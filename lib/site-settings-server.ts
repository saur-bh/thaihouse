import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  DEFAULT_STUDIO_SETTINGS,
  normalizeStudioSettings,
  type StudioSettings,
} from './site-settings';

const SETTINGS_DIR = path.join(process.cwd(), 'data');
const SETTINGS_FILE = path.join(SETTINGS_DIR, 'site-settings.json');
const TMP_FALLBACK_FILE = path.join(os.tmpdir(), 'thaihaus-site-settings.json');

async function tryReadSettingsFile(filePath: string): Promise<StudioSettings | null> {
  try {
    const raw = await readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return normalizeStudioSettings(parsed);
  } catch {
    return null;
  }
}

async function atomicWriteJson(filePath: string, payload: string): Promise<void> {
  const dir = path.dirname(filePath);
  await mkdir(dir, { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tempPath, payload, 'utf8');
  await rename(tempPath, filePath);
}

export async function readStudioSettings(): Promise<StudioSettings> {
  const [primary, fallback] = await Promise.all([
    tryReadSettingsFile(SETTINGS_FILE),
    tryReadSettingsFile(TMP_FALLBACK_FILE),
  ]);

  if (primary && fallback) {
    return Date.parse(fallback.updatedAt) > Date.parse(primary.updatedAt)
      ? fallback
      : primary;
  }
  return primary ?? fallback ?? DEFAULT_STUDIO_SETTINGS;
}

export async function writeStudioSettings(
  next: StudioSettings
): Promise<StudioSettings> {
  const normalized = normalizeStudioSettings({
    ...next,
    updatedAt: new Date().toISOString(),
  });
  const payload = JSON.stringify(normalized, null, 2);

  try {
    await atomicWriteJson(SETTINGS_FILE, payload);
    return normalized;
  } catch {
    await atomicWriteJson(TMP_FALLBACK_FILE, payload);
    return normalized;
  }
}
