import { z } from 'zod';
import type { Answers } from './answers';

/** Versi skema hash. Naikkan kalau bentuk Answers berubah. */
export const SHARE_VERSION = 1;

const gb = z.union([z.number().int().positive().max(100_000), z.literal('unknown'), z.null()]);

export const answersSchema = z.object({
  forThisDevice: z.enum(['yes', 'no']).nullable(),
  windowsVersion: z.enum(['10', '11', 'older', 'unknown']).nullable(),
  cpuText: z.string().max(200),
  cpuUnknown: z.boolean(),
  ramGB: gb,
  storageGB: gb,
  storageType: z.enum(['ssd', 'hdd', 'emmc', 'unknown']).nullable(),
  tpm: z.enum(['2.0', '1.2', 'not-found', 'unknown']).nullable(),
  biosMode: z.enum(['uefi', 'legacy', 'unknown']).nullable(),
  secureBoot: z.enum(['on', 'off', 'unsupported', 'unknown']).nullable(),
  systemType: z.enum(['x64-64', 'x64-32', 'x86-32', 'arm', 'unknown']).nullable(),
  systemTypeAuto: z.boolean(),
  uses: z.array(z.enum(['office', 'design', 'windows-only', 'gaming', 'coding'])).max(5),
  skill: z.enum(['pemula', 'lumayan', 'mahir']).nullable(),
  windowsLook: z.enum(['ya', 'tidak']).nullable(),
  healthCheck: z.enum(['pass', 'fail']).nullable(),
});

const payloadSchema = z.object({ v: z.literal(SHARE_VERSION), a: answersSchema });

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(data: string): string {
  const b64 = data.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

/** Jawaban → nilai untuk hash `#r=…`. Hash tidak pernah dikirim ke server oleh browser. */
export function encodeAnswers(answers: Answers): string {
  return toBase64Url(JSON.stringify({ v: SHARE_VERSION, a: answers }));
}

export type DecodeResult = { ok: true; answers: Answers } | { ok: false; error: string };

export function decodeAnswers(data: string): DecodeResult {
  try {
    const json: unknown = JSON.parse(fromBase64Url(data));
    const parsed = payloadSchema.safeParse(json);
    if (!parsed.success) return { ok: false, error: 'skema tidak valid' };
    return { ok: true, answers: parsed.data.a };
  } catch {
    return { ok: false, error: 'tidak bisa dibaca' };
  }
}

/** Mengambil nilai `r` dari hash seperti "#r=abc". */
export function readShareHash(hash: string): string | null {
  const m = hash.match(/^#?r=([A-Za-z0-9_-]+)$/);
  return m ? m[1] : null;
}

export function shareUrl(origin: string, answers: Answers): string {
  return `${origin}/hasil#r=${encodeAnswers(answers)}`;
}
