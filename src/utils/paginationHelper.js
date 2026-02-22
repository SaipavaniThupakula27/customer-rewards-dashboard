export const paginateData = (data, currentPage, recordsPerPage) => {
  const start = (currentPage - 1) * recordsPerPage;
  return data.slice(start, start + recordsPerPage);
};