/** Digits for https://wa.me/<digits>. Country code is kept when the person included it. */
export function whatsappDigits(value: string | null | undefined) {
  const digits = (value ?? "").replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return "";
  return digits;
}

/** Prefer a dedicated WhatsApp number, then the profile phone. Empty when neither is usable. */
export function whatsappHref(whatsapp: string | null | undefined, phone: string | null | undefined) {
  const digits = whatsappDigits(whatsapp) || whatsappDigits(phone);
  return digits ? `https://wa.me/${digits}` : "";
}
