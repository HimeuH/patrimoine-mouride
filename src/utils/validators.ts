import { QR_CODE_PREFIX } from '@/constants';

export function isValidQRCode(code: string) {
  return new RegExp(`^${QR_CODE_PREFIX}[0-9]{3,}$`, 'i').test(code);
}

export function isValidObjectId(id: string) {
  return /^(gmt|kxy|dk)-[a-z0-9-]+$/i.test(id);
}

export function isValidLanguage(lang: string) {
  return ['fr', 'en', 'wo'].includes(lang);
}

