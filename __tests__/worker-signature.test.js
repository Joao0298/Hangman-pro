const { execFileSync } = require("node:child_process");
const path = require("node:path");

describe("Cloudflare Worker Discord signature verification", () => {
  let result;

  beforeAll(() => {
    const script = `
      import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
      import { tmpdir } from "node:os";
      import { join } from "node:path";
      import { pathToFileURL } from "node:url";

      const tempDir = mkdtempSync(join(tmpdir(), "hangman-worker-test-"));
      writeFileSync(
        join(tempDir, "worker.mjs"),
        readFileSync("./src/worker.js", "utf8"),
      );
      const { default: worker } = await import(
        pathToFileURL(join(tempDir, "worker.mjs"))
      );

      try {
        const encoder = new TextEncoder();
        const pair = await crypto.subtle.generateKey(
          { name: "Ed25519" }, true, ["sign", "verify"],
        );
        const publicKey = Buffer.from(
          await crypto.subtle.exportKey("raw", pair.publicKey),
        ).toString("hex");
        const timestamp = "1798494000";
        const rawBody = '{"type":1}';
        const signature = Buffer.from(
          await crypto.subtle.sign(
            "Ed25519", pair.privateKey, encoder.encode(timestamp + rawBody),
          ),
        ).toString("base64");

        const validRequest = new Request("https://worker.test/interactions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Signature-Ed25519": signature,
            "X-Signature-Timestamp": timestamp,
          },
          body: rawBody,
        });
        const validResponse = await worker.fetch(validRequest, { PUBLIC_KEY: publicKey });
        const validBody = await validResponse.json();

        const invalidSignature = (signature[0] === "A" ? "B" : "A") + signature.slice(1);
        const invalidRequest = new Request("https://worker.test/interactions", {
          method: "POST",
          headers: {
            "X-Signature-Ed25519": invalidSignature,
            "X-Signature-Timestamp": timestamp,
          },
          body: rawBody,
        });
        const invalidResponse = await worker.fetch(invalidRequest, { PUBLIC_KEY: publicKey });
        const invalidBody = await invalidResponse.text();

        const healthResponse = await worker.fetch(
          new Request("https://worker.test/health"),
          { PUBLIC_KEY: publicKey },
        );
        const healthBody = await healthResponse.json();

        console.log(JSON.stringify({
          valid: {
            status: validResponse.status,
            body: validBody,
            contentType: validResponse.headers.get("content-type"),
          },
          invalid: { status: invalidResponse.status, body: invalidBody },
          health: { status: healthResponse.status, body: healthBody },
        }));
      } finally {
        rmSync(tempDir, { recursive: true, force: true });
      }
    `;

    const output = execFileSync(
      process.execPath,
      ["--input-type=module", "-e", script],
      { cwd: path.resolve(__dirname, ".."), encoding: "utf8" },
    );
    result = JSON.parse(output.trim());
  });

  test("accepts valid Ed25519 signature over timestamp + raw type 1 body", () => {
    expect(result.valid.status).toBe(200);
    expect(result.valid.body).toEqual({ type: 1 });
    expect(result.valid.contentType).toContain("application/json");
  });

  test("rejects an invalid Ed25519 signature", () => {
    expect(result.invalid.status).toBe(401);
    expect(result.invalid.body).toBe("invalid request signature");
  });

  test("health exposes only public-key configuration metadata", () => {
    expect(result.health.status).toBe(200);
    expect(result.health.body).toMatchObject({
      publicKeyConfigured: true,
      publicKeyLength: 64,
      publicKeyIsHex: true,
    });
    expect(result.health.body).not.toHaveProperty("publicKey");
  });
});
