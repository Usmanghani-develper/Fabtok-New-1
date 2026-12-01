import {
  APK_DOWNLOAD_URL,
  SUPPORTED_LOCATIONS,
  type VpnLocationItem,
} from '../data/fabtokData';

/**
 * Formats elapsed seconds into HH:MM:SS using padded two-digit components.
 */
export function formatConnectionTimer(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');
}

/**
 * Toggles an accordion item ensuring only one item can be open at a time.
 */
export function toggleFaqIndex(
  currentOpenId: string | null,
  targetId: string
): string | null {
  return currentOpenId === targetId ? null : targetId;
}

/**
 * Filters supported VPN locations by country, shortLabel, or subtitle.
 */
export function filterLocations(
  query: string,
  locations: VpnLocationItem[] = SUPPORTED_LOCATIONS
): VpnLocationItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return locations;
  }
  return locations.filter(
    (loc) =>
      loc.country.toLowerCase().includes(normalized) ||
      loc.shortLabel.toLowerCase().includes(normalized) ||
      loc.subtitle.toLowerCase().includes(normalized)
  );
}

/**
 * Resolves a location item by ID, defaulting safely to the first supported location (USA).
 */
export function resolveLocationPreview(
  locationId: VpnLocationItem['id'],
  locations: VpnLocationItem[] = SUPPORTED_LOCATIONS
): VpnLocationItem {
  const found = locations.find((loc) => loc.id === locationId);
  return found ?? locations[0];
}

/**
 * Verifies that any configured APK link matches the official GitHub release URL.
 */
export function isOfficialApkUrl(url: string): boolean {
  return (
    url === APK_DOWNLOAD_URL &&
    url.startsWith('https://github.com/Usmanghani-develper/Fabtok-New-1/releases/')
  );
}
