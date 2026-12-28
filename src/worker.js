const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

function hexToBytes(hex) {
  if (!/^[0-9a-f]{64}$/i.test(hex || "")) {
    throw new Error("PUBLIC_KEY must be a 32-byte hexadecimal Discord public key");
  }
  return Uint8Array.from(hex.match(/.{2}/g), (byte) => parseInt(byte, 16));
}

function decodeBase64(value) {
  if (!value || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) {
    throw new Error("Invalid signature encoding");
  }
  const binary = atob(value);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function verifyDiscordRequest(rawBody, request, publicKey) {
  const signature = request.headers.get("X-Signature-Ed25519");
  const timestamp = request.headers.get("X-Signature-Timestamp");
  if (!signature || !timestamp || !/^\d{1,20}$/.test(timestamp)) return false;
  try {
    const key = await crypto.subtle.importKey(
      "raw", hexToBytes(publicKey), { name: "Ed25519" }, false, ["verify"],
    );
    const signedMessage = new TextEncoder().encode(timestamp + rawBody);
    return await crypto.subtle.verify(
      { name: "Ed25519" }, key, decodeBase64(signature), signedMessage,
    );
  } catch {
    return false;
  }
}

async function handleInteractions(request, env) {
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405, headers: { allow: "POST" } });
  }
  if (!env.PUBLIC_KEY) return json({ error: "Worker PUBLIC_KEY is not configured" }, 503);

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > 1_048_576) {
    return json({ error: "Payload too large" }, 413);
  }
  if (!(await verifyDiscordRequest(rawBody, request, env.PUBLIC_KEY))) {
    return new Response("invalid request signature", { status: 401 });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return new Response("bad request", { status: 400 });
  }

  if (payload.type === 1) return json({ type: 1 });
  if (payload.type === 3) {
    const customId = payload.data?.custom_id;
    if (typeof customId === "string" && customId.startsWith("hangman_guess_")) {
      return json({
        type: 4,
        data: { content: `You pressed ${customId.split("_").pop()}`, flags: 64 },
      });
    }
  }
  return json({ type: 4, data: { content: "Interaction received", flags: 64 } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health" && request.method === "GET") {
      const publicKey = typeof env.PUBLIC_KEY === "string" ? env.PUBLIC_KEY : "";
      return json({
        status: "ok",
        service: "hangman-pro",
        runtime: "cloudflare-workers",
        publicKeyConfigured: publicKey.length > 0,
        publicKeyLength: publicKey.length,
        publicKeyIsHex: /^[0-9a-f]{64}$/i.test(publicKey),
      });
    }
    if (url.pathname === "/interactions") return handleInteractions(request, env);
    return new Response("Not Found", { status: 404 });
  },
};
