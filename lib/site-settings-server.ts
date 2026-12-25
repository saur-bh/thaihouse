import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  DEFAULT_STUDIO_SETTINGS,
  normalizeStudioSettings,
  type StudioSettings,
} from './site-settings';

const SETTINGS_DIR = path.join(process.cwd(), 'data');
const SETTINGS_FILE = path.join(SETTINGS_DIR, 'site-settings.json');

export async function readStudioSettings(): Promise<StudioSettings> {
  try {
    const raw = await readFile(SETTINGS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return normalizeStudioSettings(parsed);
  } catch {
    return DEFAULT_STUDIO_SETTINGS;
  }
}

export async function writeStudioSettings(
  next: StudioSettings
): Promise<StudioSettings> {
  const normalized = normalizeStudioSettings({
    ...next,
    updatedAt: new Date().toISOString(),
  });
  await mkdir(SETTINGS_DIR, { recursive: true });
  await writeFile(SETTINGS_FILE, JSON.stringify(normalized, null, 2), 'utf8');
  return normalized;
}
