import test from 'node:test';
import assert from 'node:assert/strict';
import { CAMPUS_TRACKS, completedTrackCount, countMarked, summarizeProgress } from './campusProgress';

test('the campus map has one track per lab anchor', () => {
  assert.equal(CAMPUS_TRACKS.length, 13);
  const anchors = new Set(CAMPUS_TRACKS.map((track) => track.anchor));
  assert.equal(anchors.size, 13);
  for (const track of CAMPUS_TRACKS) {
    assert.ok(track.moduleCount >= 4);
    assert.ok(track.storageKey.length > 0);
  }
});

test('a boolean map and an id list both count, and a full track is complete', () => {
  assert.equal(countMarked({ a: true, b: false, c: true }, 'record'), 2);
  assert.equal(countMarked(['m1', 'm2'], 'array'), 2);
  assert.equal(countMarked({ a: true }, 'array'), 0);

  const drawing = CAMPUS_TRACKS.find((track) => track.anchor === 'drawing');
  assert.ok(drawing);
  const stored: Record<string, unknown> = {
    [drawing.storageKey]: Array.from({ length: drawing.moduleCount }, (_, index) => `m${index}`),
  };
  const summary = summarizeProgress(stored);
  const row = summary.find((item) => item.anchor === 'drawing');
  assert.equal(row?.done, drawing.moduleCount);
  assert.equal(row?.complete, true);
  assert.equal(completedTrackCount(summary), 1);
});
