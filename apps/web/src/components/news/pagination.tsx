import { Chip } from "@portal-app/ui/components/chip";
import type { Route } from "next";
import Link from "next/link";

import { paginationItems } from "@/lib/pagination";

type PaginationProps = {
	currentPage: number;
	totalPages: number;
	/** Base path the page number is appended to as `?page=`. */
	basePath: string;
};

export function Pagination({
	currentPage,
	totalPages,
	basePath,
}: PaginationProps) {
	if (totalPages <= 1) {
		return null;
	}

	const hrefFor = (page: number) => `${basePath}?page=${page}` as Route;

	return (
		<nav
			aria-label="Paginação"
			className="flex flex-wrap items-center gap-1 pt-stack sm:gap-2"
		>
			{currentPage > 1 ? (
				<Link href={hrefFor(currentPage - 1)} aria-label="Página anterior">
					<Chip>‹</Chip>
				</Link>
			) : null}

			{paginationItems(currentPage, totalPages).map((item) => {
				if (item.type === "gap") {
					return (
						<span
							key={item.key}
							aria-hidden="true"
							className="px-1 text-ink-muted"
						>
							…
						</span>
					);
				}

				return item.page === currentPage ? (
					<Chip key={item.page} variant="selected" aria-current="page">
						{item.page}
					</Chip>
				) : (
					<Link key={item.page} href={hrefFor(item.page)}>
						<Chip>{item.page}</Chip>
					</Link>
				);
			})}

			{currentPage < totalPages ? (
				<Link href={hrefFor(currentPage + 1)} aria-label="Próxima página">
					<Chip>›</Chip>
				</Link>
			) : null}
		</nav>
	);
}
