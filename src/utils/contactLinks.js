/**
 * Builds a clean WhatsApp click-to-chat URL (`https://wa.me/...`) when a valid
 * phone number (with country code, e.g. "919876543210") is configured.
 * Returns an empty string if no valid number is set yet.
 */
export function buildWhatsAppUrl(whatsappConfig, customMessage = '') {
  const rawNumber = String(whatsappConfig?.number || '').replace(/\D/g, '');
  if (rawNumber.length < 10) return '';

  const text = String(
    customMessage ||
      whatsappConfig?.defaultMessage ||
      'Hi Subhash! I visited your portfolio and would like to connect.'
  ).trim();

  return text
    ? `https://wa.me/${rawNumber}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${rawNumber}`;
}
