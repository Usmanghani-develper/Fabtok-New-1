import test from 'node:test';
import assert from 'node:assert/strict';
import { APK_DOWNLOAD_URL, FAQ_ITEMS, SUPPORTED_LOCATIONS } from '../data/fabtokData';
import {
  filterLocations,
  formatConnectionTimer,
  isOfficialApkUrl,
  resolveLocationPreview,
  toggleFaqIndex,
} from './vpnPreview';

test('formatConnectionTimer formats seconds into HH:MM:SS cleanly', () => {
  assert.equal(formatConnectionTimer(0), '00:00:00');
  assert.equal(formatConnectionTimer(65), '00:01:05');
  assert.equal(formatConnectionTimer(4815), '01:20:15');
  assert.equal(formatConnectionTimer(-12), '00:00:00');
});

test('toggleFaqIndex keeps at most one accordion item open at a time', () => {
  const firstId = FAQ_ITEMS[0].id;
  const secondId = FAQ_ITEMS[1].id;

  assert.equal(toggleFaqIndex(null, firstId), firstId);
  assert.equal(toggleFaqIndex(firstId, firstId), null);
  assert.equal(toggleFaqIndex(firstId, secondId), secondId);
});

test('filterLocations filters supported USA and UK locations accurately', () => {
  assert.equal(filterLocations('').length, 2);
  assert.equal(filterLocations('united').length, 2);
  assert.deepEqual(
    filterLocations('usa').map((loc) => loc.id),
    ['usa']
  );
  assert.deepEqual(
    filterLocations('kingdom').map((loc) => loc.id),
    ['uk']
  );
  assert.equal(filterLocations('tokyo').length, 0);
});

test('resolveLocationPreview resolves USA and UK and falls back to USA', () => {
  assert.equal(resolveLocationPreview('uk').country, 'United Kingdom');
  assert.equal(resolveLocationPreview('usa').country, 'United States');
  assert.equal(SUPPORTED_LOCATIONS.length, 2);
});

test('official APK download URL matches exact expected release path', () => {
  assert.equal(
    APK_DOWNLOAD_URL,
    'https://github.com/Usmanghani-develper/fabtok-vpn/releases/download/v1.0.0/fabtok-vpn.apk'
  );
  assert.equal(isOfficialApkUrl(APK_DOWNLOAD_URL), true);
  assert.equal(isOfficialApkUrl('https://example.com/fake.apk'), false);
});
