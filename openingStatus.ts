import { CONTACT_INFO } from './constants';

/** Whether the parlour is open now, using the time in Sri Lanka. */
export function openingStatus(now = new Date()): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(now)
      .map((part) => [part.type, part.value])
  );
  const day = parts.weekday === 'Sat' || parts.weekday === 'Sun' ? parts.weekday : 'Mon - Fri';
  const time = CONTACT_INFO.hours.find((h) => h.day === day)?.time ?? '';
  const [opens, closes] = time.split(' - ');
  if (!closes) return 'By appointment today';
  const current = `${parts.hour}:${parts.minute}`;
  if (current < opens) return `Opens today at ${opens}`;
  return current < closes ? `Open now until ${closes}` : 'Closed now';
}
