import { describe, expect, it } from "vitest";
import { buildContactMailto } from "@/lib/mailto";

describe("Contact email draft", () => {
  it("addresses Youssef and includes the subject and all visitor details", () => {
    const result = buildContactMailto({
      to: "elshazlyyoussef10@gmail.com",
      subject: "Website project inquiry",
      nameLabel: "Name",
      emailLabel: "Email",
      name: "Test Visitor",
      email: "visitor@example.com",
      message: "I need a one-page website.",
    });

    const url = new URL(result);
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("elshazlyyoussef10@gmail.com");
    expect(url.searchParams.get("subject")).toBe("Website project inquiry");
    expect(url.searchParams.get("body")).toBe("Name: Test Visitor\nEmail: visitor@example.com\n\nI need a one-page website.");
  });
});
