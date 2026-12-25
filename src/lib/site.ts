// TODO: Replace the WhatsApp number placeholder with the real number
// (country code + number, digits only, e.g. 91XXXXXXXXXX) when it is available.
export const WHATSAPP_NUMBER = 'TODO_WHATSAPP_NUMBER';

// TODO: Replace the phone number placeholder with the real number when it is available.
export const PHONE_NUMBER = 'TODO_PHONE_NUMBER';

// TODO: Replace the email placeholder with the real email address when it is available.
export const EMAIL_ADDRESS = 'TODO_EMAIL_ADDRESS';

export const WHATSAPP_DEFAULT_MESSAGE = 'Namaste, mujhe apne business ke liye website chahiye';

export function whatsappHref(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const telHref = `tel:${PHONE_NUMBER}`;
export const mailtoHref = `mailto:${EMAIL_ADDRESS}`;
