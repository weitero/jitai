import { describe, expect, it } from 'vitest';
import { PAIRS, toKyu, toShin } from './pairs';

describe('kanji mappings', () => {
	it('contains no duplicate mapping pairs', () => {
		const distinctPairCount = new Set(PAIRS.map((pair) => JSON.stringify(pair))).size;

		expect(distinctPairCount).toBe(PAIRS.length);
	});

	it('leaves 弁 unchanged for kyūjitai and converts its old forms to 弁', () => {
		expect(toKyu.has('弁')).toBe(false);
		expect(['辨', '瓣', '辯'].map((character) => toShin.get(character))).toEqual([
			'弁',
			'弁',
			'弁',
		]);
	});
});
