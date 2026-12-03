export const BUSINESS_NAME = "Vyro Marketing Agency";
export const EMAIL = "vyromarketingagency@gmail.com";
/** Local format as given by the business. */
export const PHONE_DISPLAY = "078 840 3006";
/** South African mobile number in international format, digits only (for wa.me). */
export const WHATSAPP_NUMBER = "27788403006";
export const WHATSAPP_MESSAGE = "Hi Vyro, I'd like to chat about a new website for my business.";

export function whatsappUrl(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function emailUrl(subject = "New website enquiry"): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
