import { describe, expect, it } from "vitest";

import { EMAIL, PHONE_DISPLAY, emailUrl, whatsappUrl } from "@/lib/site";

describe("Vyro contact details", () => {
  it("opens WhatsApp chats to 078 840 3006 in international format", () => {
    expect(whatsappUrl()).toMatch(/^https:\/\/wa\.me\/27788403006\?text=/);
    expect(PHONE_DISPLAY).toBe("078 840 3006");
  });

  it("sends email to vyromarketingagency@gmail.com", () => {
    expect(EMAIL).toBe("vyromarketingagency@gmail.com");
    expect(emailUrl()).toMatch(/^mailto:vyromarketingagency@gmail\.com\?/);
  });
});
