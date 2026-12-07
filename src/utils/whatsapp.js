import { SALON_INFO } from '../data/salon';

/**
 * Builds a clean WhatsApp enquiry URL when a confirmed number is configured,
 * or returns null when operating in demonstration mode.
 */
export function buildWhatsAppUrl({ name = '', service = '', preferredDate = '', message = '' } = {}) {
  const cleanDigits = SALON_INFO.whatsapp.configuredNumber.replace(/\D/g, '');
  if (!SALON_INFO.whatsapp.isActive || !cleanDigits) {
    return null;
  }

  const lines = ['Hello ID Hair and Beauty, I would like to enquire about an appointment.'];
  if (name.trim()) lines.push(`Name: ${name.trim()}`);
  if (service.trim()) lines.push(`Service: ${service.trim()}`);
  if (preferredDate.trim()) lines.push(`Preferred date: ${preferredDate.trim()}`);
  if (message.trim()) lines.push(`Notes: ${message.trim()}`);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}

/**
 * Formats an enquiry draft into plain text for preview or clipboard copying.
 */
export function formatEnquiryText({ name = '', service = '', preferredDate = '', message = '' } = {}) {
  const parts = ['ID Hair and Beauty — Appointment Enquiry'];
  if (name.trim()) parts.push(`Name: ${name.trim()}`);
  if (service.trim()) parts.push(`Service: ${service.trim()}`);
  if (preferredDate.trim()) parts.push(`Preferred date: ${preferredDate.trim()}`);
  if (message.trim()) parts.push(`Notes: ${message.trim()}`);
  return parts.join('\n');
}
