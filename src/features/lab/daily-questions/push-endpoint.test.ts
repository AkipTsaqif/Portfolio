import { describe, expect, test } from "bun:test";
import { parse } from "node:url";
import { isAllowedPushEndpoint } from "./push-endpoint";

const ACCEPTED_ENDPOINTS = [
  "https://fcm.googleapis.com/fcm/send/fake-token-123:APA91bFakePayload",
  "https://updates.push.services.mozilla.com/wpush/v2/fake-token-123",
  "https://web.push.apple.com/fake-token-123",
  "https://wns2-par02p.notify.windows.com/w/?token=fake-token-123",
];

describe("isAllowedPushEndpoint", () => {
  test("accepts one endpoint for each official push service", () => {
    for (const endpoint of ACCEPTED_ENDPOINTS) {
      expect(isAllowedPushEndpoint(endpoint)).toBe(true);
    }
  });

  test("only accepts hosts both URL parsers read the same way", () => {
    for (const endpoint of ACCEPTED_ENDPOINTS) {
      expect(parse(endpoint).hostname).toBe(new URL(endpoint).hostname);
    }
  });

  test("rejects every endpoint outside the official push services", () => {
    const rejected = [
      // plain http
      "http://fcm.googleapis.com/fcm/send/fake-token-123",
      // non-default port
      "https://fcm.googleapis.com:8443/fcm/send/fake-token-123",
      // credentials in the URL
      "https://user:pass@fcm.googleapis.com/fcm/send/fake-token-123",
      // loopback and link-local addresses
      "https://localhost/push",
      "https://127.0.0.1/push",
      "https://169.254.169.254/latest/meta-data",
      // IPv6 literal
      "https://[2001:db8::1]/push",
      // lookalike suffix
      "https://fcm.googleapis.com.attacker.test/fcm/send/fake-token-123",
      // lookalike prefix
      "https://notpush.apple.com/fake-token-123",
      // bare Apple parent domain
      "https://push.apple.com/fake-token-123",
      // odd hosts that legacy url.parse() reads differently from new URL()
      "https://evil.test;.push.apple.com/x",
      "https://evil.test'.push.apple.com/x",
      "https://evil.test%2Epush.apple.com/x",
      "https://evil.test!.push.apple.com/x",
      "https://evil.test\\.push.apple.com/x",
      // unicode host
      "https://evil.testé.push.apple.com/x",
      // trailing-dot host
      "https://fcm.googleapis.com./x",
      // leading space
      " https://fcm.googleapis.com/fcm/send/fake-token-123",
      // embedded newline or tab in the host
      "https://evil\n.test.push.apple.com/x",
      "https://evil\t.test.push.apple.com/x",
      // not a URL at all
      "not a url",
    ];

    for (const value of rejected) {
      expect(isAllowedPushEndpoint(value)).toBe(false);
    }
  });
});
