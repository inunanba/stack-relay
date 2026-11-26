// Live adapter acceptance tests, excluded from npm test. KIRO_LIVE tasks L1/L2.
import test from 'node:test';
import assert from 'node:assert/strict';
import {compare} from '../src/diff.js';
import {fixture,stacks} from '../src/stacks.js';
import {liveTarget} from './revision-target.js';
test('live adapter must open the first affected card, not a valid later link',()=>{
  assert.equal(liveTarget(compare(fixture,stacks.v1,stacks.v2)),3);
});
test('live adapter falls back to card 2 for an unknown revision',()=>{
  assert.equal(liveTarget(compare({version:'vX',path:[1,2,3,4,6]},stacks.v1,stacks.v2)),2);
});
test('live adapter reports no change when before and after are identical',()=>{
  assert.equal(liveTarget(compare(fixture,stacks.v1,stacks.v1)),null);
});
