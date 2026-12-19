import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comingUp } from './worktable.ts';

const NOW = Date.parse('2026-12-19T15:00:00Z');
const empty = { notices: [], seasons: [] };

test('nothing with a date is an empty list', () => {
  assert.deepEqual(comingUp(empty, NOW), []);
  const noEnd = { ...empty, notices: [{ _id: 'a', name: 'Hello' }] };
  assert.deepEqual(comingUp(noEnd, NOW), []);
});

test('a finished notice is gone, and the soonest date comes first', () => {
  const rows = comingUp(
    {
      ...empty,
      notices: [
        { _id: 'late', name: 'Late', endDate: '2027-02-01T17:00:00Z' },
        { _id: 'done', name: 'Done', endDate: '2026-12-01T17:00:00Z' },
        { _id: 'next', name: 'Next', startDate: '2026-12-26T17:00:00Z' },
      ],
    },
    NOW,
  );
  assert.deepEqual(
    rows.map((r) => [r.id, r.showing, r.when]),
    [
      ['next', false, 'Goes up Saturday, December 26'],
      ['late', true, 'Comes down Monday, February 1'],
    ],
  );
});

test('a season page shows its own order-by words, unless they are still a starting point', () => {
  const rows = comingUp(
    {
      ...empty,
      seasons: [
        { _id: 's1', name: 'Wedding season', orderBy: 'Order six weeks before the big day' },
        { _id: 's2', name: 'Graduation', orderBy: 'Order by [the date] for graduation' },
      ],
    },
    NOW,
  );
  assert.deepEqual(
    rows.map((r) => r.when),
    ['Order six weeks before the big day'],
  );
});
