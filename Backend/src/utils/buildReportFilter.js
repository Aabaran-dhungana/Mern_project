// makes the mongodb filter for search, category and status
const buildReportFilter = (query) => {
  const filter = {};

  if (query.category) {
    filter.category = String(query.category);
  }
  if (query.status) {
    filter.status = String(query.status);
  }
  if (query.search) {
    // remove special regex characters so the search is safe
    const text = String(query.search)
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: { $regex: text, $options: "i" } },
      { description: { $regex: text, $options: "i" } },
      { location: { $regex: text, $options: "i" } },
    ];
  }

  return filter;
};

export default buildReportFilter;
