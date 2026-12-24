import { describe, expect, it } from "vitest";

import { paginationItems } from "@/lib/pagination";

const shown = (currentPage: number, totalPages: number) =>
	paginationItems(currentPage, totalPages)
		.map((item) => (item.type === "page" ? item.page : "…"))
		.join(" ");

describe("paginationItems", () => {
	it("mostra todas as páginas quando são poucas", () => {
		expect(shown(1, 1)).toBe("1");
		expect(shown(4, 7)).toBe("1 2 3 4 5 6 7");
	});

	it("abre a janela no começo, no meio e no fim", () => {
		expect(shown(1, 48)).toBe("1 2 3 4 5 … 48");
		expect(shown(4, 48)).toBe("1 2 3 4 5 … 48");
		expect(shown(5, 48)).toBe("1 … 4 5 6 … 48");
		expect(shown(44, 48)).toBe("1 … 43 44 45 … 48");
		expect(shown(45, 48)).toBe("1 … 44 45 46 47 48");
		expect(shown(48, 48)).toBe("1 … 44 45 46 47 48");
	});

	it("nunca passa de sete itens e sempre inclui a página atual e as vizinhas", () => {
		for (const total of [8, 9, 48, 500]) {
			for (let current = 1; current <= total; current++) {
				const items = paginationItems(current, total);
				const pages = items.flatMap((item) =>
					item.type === "page" ? [item.page] : [],
				);

				expect(items).toHaveLength(7);
				expect(new Set(pages).size).toBe(pages.length);
				expect(pages).toContain(1);
				expect(pages).toContain(total);
				expect(pages).toContain(Math.max(1, current - 1));
				expect(pages).toContain(current);
				expect(pages).toContain(Math.min(total, current + 1));
			}
		}
	});
});
