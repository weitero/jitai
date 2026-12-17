export function parsePairs(text: string) {
	const pairs: [string, string][] = [];
	const badLines: number[] = [];
	text.split('\n').forEach((line, i) => {
		const chars = Array.from(line.replace(/\s/g, ''));
		if (chars.length === 0) return;
		if (chars.length === 2) pairs.push([chars[0]!, chars[1]!]);
		else badLines.push(i + 1);
	});
	return { pairs, badLines };
}

export function parseKanjiList(text: string) {
	const kanjiList: string[] = [];
	const chars = Array.from(text.replace(/\s\n/g, ''));
	if (chars.length !== 0) chars.forEach((value) => kanjiList.push(value));
	return kanjiList;
}
