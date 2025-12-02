const applySearch = (paintings, searchTerm) => {
  if (!searchTerm) return paintings;
  return paintings.filter(p => 
    p.title.toLowerCase().includes(searchTerm) || 
    p.artist.toLowerCase().includes(searchTerm) || 
    p.description.toLowerCase().includes(searchTerm)
  );
};

const applyFilters = (paintings, filters) => {
  let filtered = [...paintings];
  
  if (filters.genre) {
    const genreTerm = filters.genre.toLowerCase();
    filtered = filtered.filter(p => p.genre.some(g => g.toLowerCase().includes(genreTerm)));
  }
  
  if (filters.artist) {
    filtered = filtered.filter(p => p.artist.toLowerCase().includes(filters.artist.toLowerCase()));
  }
  
  if (filters.minYear) filtered = filtered.filter(p => p.year >= parseInt(filters.minYear));
  if (filters.maxYear) filtered = filtered.filter(p => p.year <= parseInt(filters.maxYear));
  if (filters.minPrice) filtered = filtered.filter(p => p.price >= parseInt(filters.minPrice));
  if (filters.maxPrice) filtered = filtered.filter(p => p.price <= parseInt(filters.maxPrice));
  if (filters.featured !== undefined) {
    filtered = filtered.filter(p => p.isFeatured === (filters.featured === 'true'));
  }
  
  return filtered;
};

const applySorting = (paintings, sortBy, sortOrder = 'asc') => {
  if (!sortBy) return paintings;
  
  return [...paintings].sort((a, b) => {
    const getValue = (obj, path) => path.split('.').reduce((acc, part) => acc?.[part], obj);
    const valueA = getValue(a, sortBy) || '';
    const valueB = getValue(b, sortBy) || '';
    
    if (typeof valueA === 'number' && typeof valueB === 'number') {
      return (sortOrder === 'desc' ? -1 : 1) * (valueA - valueB);
    }
    
    return (sortOrder === 'desc' ? -1 : 1) * String(valueA).localeCompare(String(valueB));
  });
};

const applyPagination = (paintings, page, limit) => {
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 10;
  const start = (pageNum - 1) * limitNum;
  const end = Math.min(start + limitNum, paintings.length);
  
  return {
    data: paintings.slice(start, end),
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(paintings.length / limitNum),
      itemsPerPage: limitNum,
      totalItems: paintings.length,
      hasNextPage: pageNum < Math.ceil(paintings.length / limitNum),
      hasPrevPage: pageNum > 1
    }
  };
};

module.exports = { applySearch, applyFilters, applySorting, applyPagination };
