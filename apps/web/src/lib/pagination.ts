export const DEFAULT_PAGE_SIZE = 6;

export type Paginated<T> = {
	items: T[];
	currentPage: number;
	totalPages: number;
};

/** Clamps out-of-range pages instead of rendering an empty listing. */
export function paginate<T>(
	items: T[],
	requestedPage: number,
	pageSize: number = DEFAULT_PAGE_SIZE,
): Paginated<T> {
	const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
	const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
	const start = (currentPage - 1) * pageSize;

	return {
		items: items.slice(start, start + pageSize),
		currentPage,
		totalPages,
	};
}

/** Reads `?page=` without trusting it. */
export function parsePageParam(value: string | string[] | undefined): number {
	const raw = Array.isArray(value) ? value[0] : value;
	const parsed = Number.parseInt(raw ?? "1", 10);

	return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export type PaginationItem =
	| { type: "page"; page: number }
	| { type: "gap"; key: "start" | "end" };

/** Primeira, última, a atual com uma vizinha de cada lado e as duas lacunas. */
const MAX_PAGINATION_SLOTS = 7;

/**
 * Quais números a barra de paginação mostra.
 *
 * O total de itens tem teto fixo: a barra desenhava uma página por matéria
 * acumulada, e passou da largura da tela conforme o acervo cresceu. Perto das
 * pontas a janela encosta na borda em vez de encolher, para os botões não
 * mudarem de lugar a cada clique.
 */
export function paginationItems(
	currentPage: number,
	totalPages: number,
): PaginationItem[] {
	const range = (from: number, to: number): PaginationItem[] =>
		Array.from({ length: to - from + 1 }, (_, index) => ({
			type: "page",
			page: from + index,
		}));

	if (totalPages <= MAX_PAGINATION_SLOTS) {
		return range(1, totalPages);
	}

	// Primeira ou última + lacuna ocupam dois lugares; o resto é número corrido.
	const edgeSize = MAX_PAGINATION_SLOTS - 2;

	if (currentPage < edgeSize) {
		return [
			...range(1, edgeSize),
			{ type: "gap", key: "end" },
			...range(totalPages, totalPages),
		];
	}

	if (currentPage > totalPages - edgeSize + 1) {
		return [
			...range(1, 1),
			{ type: "gap", key: "start" },
			...range(totalPages - edgeSize + 1, totalPages),
		];
	}

	return [
		...range(1, 1),
		{ type: "gap", key: "start" },
		...range(currentPage - 1, currentPage + 1),
		{ type: "gap", key: "end" },
		...range(totalPages, totalPages),
	];
}
