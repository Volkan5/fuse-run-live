import test from 'node:test';
import assert from 'node:assert/strict';
import { readGift, readLike } from '../server/normalize.js';
const user = { displayId: 'ayse', nickname: 'Ayşe' };
test('a running streak is ignored, its end counts once', () => {
  const rose = { giftId: '5655', gift: { name: 'Rose', type: 1, diamondCount: 1 }, user };
  assert.equal(readGift({ ...rose, repeatCount: 3, repeatEnd: 0 }), null);
  assert.deepEqual(readGift({ ...rose, repeatCount: 4, repeatEnd: 1 }), { user: 'ayse', name: 'Rose', diamonds: 1, count: 4 });
});
test('a big gift keeps its name and value', () => {
  assert.deepEqual(readGift({ gift: { name: 'Lion', type: 2, diamondCount: 29999 }, user, repeatCount: 1, repeatEnd: 0 }), { user: 'ayse', name: 'Lion', diamonds: 29999, count: 1 });
});
test('old field names still work', () => {
  assert.equal(readGift({ giftDetails: { giftName: 'Rose', giftType: 1, diamondCount: 1 }, repeatEnd: true, repeatCount: 2, user: { uniqueId: 'ali' } }).user, 'ali');
});
test('likes use the real count', () => assert.deepEqual(readLike({ count: 15, user }), { user: 'ayse', count: 15 }));
