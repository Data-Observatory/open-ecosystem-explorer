import { describe, expect, it } from 'vitest';
import { loadRealVocab } from '../../fixtures/load-real-vocab.js';

const { predicatesVocab } = loadRealVocab();

/** Words that agree in gender with the entity a label is read after. */
const GENDERED = [
	/(?:^|\s)\p{L}+(?:ad|id)[oa]s?\s+(?:por|a|en)(?:\s|$)/u, // operado por, exigida por
	/(?:^|\s)sujet[oa]s?(?:\s|$)/u,
	/(?:^|\s)(?:del|de la|de los|de las) que(?:\s|$)/u, // del que dependen
	/(?:o\/a|un\/a)/u
];

describe('Spanish predicate labels', () => {
	it.each(['operado por', 'exigida por', 'sujeto a', 'del que dependen', 'es un/a'])(
		'the check recognises "%s" as gendered',
		(label) => {
			expect(GENDERED.some((re) => re.test(label))).toBe(true);
		}
	);

	it('do not agree in gender with the entity they are read after', () => {
		for (const [id, def] of predicatesVocab) {
			for (const label of [def.label.es, def.inverseLabel.es]) {
				expect(
					GENDERED.filter((re) => re.test(label ?? '')),
					`${id}: "${label}"`
				).toEqual([]);
			}
		}
	});
});
