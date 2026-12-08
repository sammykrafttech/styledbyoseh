import { siteConfig } from '../config/siteConfig';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${siteConfig.contact.whatsappUrl}?text=${encoded}`;
}

export function buildGeneralInquiryWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Hello Styled by Oseh, I visited your website and would love to inquire about booking an appointment.'
  );
}

export function buildServiceInquiryWhatsAppUrl(serviceName: string): string {
  return buildWhatsAppUrl(
    `Hello Styled by Oseh, I would like to inquire about "${serviceName}" (availability, hair requirements, and rate).`
  );
}

export interface BookingWhatsAppPayload {
  reference: string;
  serviceName: string;
  dateFormatted: string;
  timeLabel: string;
  fullName: string;
  whatsappPhone: string;
  email?: string;
  notes?: string;
}

export function buildBookingRequestWhatsAppUrl(payload: BookingWhatsAppPayload): string {
  const lines = [
    `Hello Styled by Oseh, I have submitted a booking request via your website.`,
    ``,
    `Reference: ${payload.reference}`,
    `Service: ${payload.serviceName}`,
    `Preferred Date: ${payload.dateFormatted}`,
    `Preferred Time: ${payload.timeLabel} (${siteConfig.booking.timezoneLabel})`,
    `Name: ${payload.fullName}`,
    `WhatsApp: ${payload.whatsappPhone}`,
  ];

  if (payload.email?.trim()) {
    lines.push(`Email: ${payload.email.trim()}`);
  }

  if (payload.notes?.trim()) {
    lines.push(`Notes: ${payload.notes.trim()}`);
  }

  lines.push(``);
  lines.push(`I understand appointments are booked in advance and the no-refund policy applies. Please let me know the next steps to confirm.`);

  return buildWhatsAppUrl(lines.join('\n'));
}
