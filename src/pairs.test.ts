import { describe, expect, it } from 'vitest';
import { BUILTINS } from './pairs';

const PAIRS = BUILTINS.flatMap(({ pairs }) => pairs);

describe('kanji mappings', () => {
	it('contains no duplicate mapping pairs', () => {
		const distinctPairCount = new Set(PAIRS.map((pair) => JSON.stringify(pair))).size;
		expect(distinctPairCount).toBe(PAIRS.length);
	});

	it('includes all three old forms of 弁 in the mapping data', () => {
		const oldForms = PAIRS.filter(([shin]) => shin === '弁').map(([, kyu]) => kyu);

		expect(oldForms).toEqual(['辨', '瓣', '辯']);
	});
});
