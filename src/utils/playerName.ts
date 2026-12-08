export const PLAYER_NAME_STORAGE_KEY = 'magic_book_player_name_v1';

export function normalizePlayerName(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 24);
}

export function getDisplayPlayerName(playerName?: string): string {
  const trimmed = (playerName ?? '').trim();
  return trimmed || 'Cậu bé';
}

export function getLowerPlayerName(playerName?: string): string {
  const trimmed = (playerName ?? '').trim();
  return trimmed || 'cậu bé';
}

export function isProtagonistSpeaker(
  speaker: string | undefined,
  playerName?: string
): boolean {
  if (!speaker) return false;
  if (speaker === 'Cậu bé') return true;
  const trimmed = (playerName ?? '').trim();
  return Boolean(trimmed) && speaker === trimmed;
}

export function personalizeAwakenedText(
  text: string,
  playerName?: string
): string {
  const trimmed = (playerName ?? '').trim();
  if (!trimmed) return text;
  return text
    .replace(/CẬU BÉ/g, trimmed.toUpperCase())
    .replace(/Cậu bé/g, trimmed)
    .replace(/cậu bé/g, trimmed)
    .replace(/ký chủ/g, trimmed)
    .replace(/lữ khách nhỏ/g, trimmed)
    .replace(/Chào bạn!/g, `Chào ${trimmed}!`)
    .replace(/Cảm ơn bạn,/g, `Cảm ơn ${trimmed},`)
    .replace(/Cảm ơn cháu đã/g, `Cảm ơn ${trimmed} đã`)
    .replace(/Chúc mừng con!/g, `Chúc mừng ${trimmed}!`)
    .replace(/Một khuôn mặt lạ lẫm!/g, `Chào mừng ${trimmed}!`);
}
