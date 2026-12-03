import { site } from '../data/site';

/** Escape teks sesuai RFC 5545 §3.3.11: backslash, titik koma, koma, baris baru. */
export function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/** Lipat baris lebih dari 75 oktet (RFC 5545 §3.1) dengan CRLF + spasi. */
export function foldIcsLine(line: string): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let current = '';
  let size = 0;
  const limit = () => (parts.length === 0 ? 75 : 74); // baris lanjutan diawali satu spasi
  for (const ch of line) {
    const len = encoder.encode(ch).length;
    if (size + len > limit()) {
      parts.push(current);
      current = '';
      size = 0;
    }
    current += ch;
    size += len;
  }
  parts.push(current);
  return parts.join('\r\n ');
}

function utcStamp(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return (
    `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}` +
    `T${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}Z`
  );
}

/** Isi file .ics pengingat ESU (Bagian 13.6). Baris dipisah \r\n. */
export function buildEsuReminderIcs(now: Date = new Date(), siteUrl: string = site.url): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Estafet//ID',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:esu-reminder-20270912@estafet',
    `DTSTAMP:${utcStamp(now)}`,
    'DTSTART;VALUE=DATE:20270912',
    'DTEND;VALUE=DATE:20270913',
    `SUMMARY:${escapeIcsText('Sebulan lagi ESU Windows 10 berakhir (12 Okt 2027)')}`,
    `DESCRIPTION:${escapeIcsText(`Siapkan pindah ke Windows 11 atau Linux. Panduan: ${siteUrl}/panduan/esu`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}

/** Unduh file .ics lewat Blob, tanpa server. */
export function downloadEsuReminder(): void {
  const blob = new Blob([buildEsuReminderIcs()], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'pengingat-esu-windows-10.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
