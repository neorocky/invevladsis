/**
 * Interface defining the structure of a paginated response
 * @template T The type of items in the data array
 */
export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  currentPage: number;
  nextPage: number | null;
  prevPage: number | null;
  lastPage: number;
}

/**
 * Creates a paginated response from an array and total count
 * @template T The type of items in the data array
 * @param {[T[], number]} data Tuple containing the data array and total count
 * @param {number} page Current page number
 * @param {number} limit Number of items per page
 * @returns {PaginatedResponse<T>} Paginated response object
 */
export const paginateResponse = <T>(
  data: [T[], number],
  page: number,
  limit: number,
): PaginatedResponse<T> => {
  const [result, total] = data;
  const lastPage = Math.ceil(total / limit);
  const nextPage = Number(page) + 1 <= lastPage ? Number(page) + 1 : null;
  const prevPage = page - 1 < 1 ? null : page - 1;
  return {
    data: [...result],
    totalCount: total,
    currentPage: Number(page),
    nextPage: nextPage,
    prevPage: prevPage,
    lastPage: lastPage,
  };
};
