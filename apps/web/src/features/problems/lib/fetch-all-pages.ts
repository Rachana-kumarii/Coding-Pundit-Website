export async function fetchAllPages<TItem extends { id: string }>(
  fetchPage: (page: number) => Promise<{ data: TItem[]; pagination: { totalPages: number } }>,
): Promise<TItem[]> {
  const firstPage = await fetchPage(1);
  const otherPages = await Promise.all(
    Array.from({ length: Math.max(0, firstPage.pagination.totalPages - 1) }, (_, index) =>
      fetchPage(index + 2),
    ),
  );
  const items = [firstPage, ...otherPages].flatMap((page) => page.data);

  return [...new Map(items.map((item) => [item.id, item])).values()];
}
