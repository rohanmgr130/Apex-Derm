"use client";

import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export function ShopCatalog({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [type, setType] = useState("All");
  const [skinType, setSkinType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const brands = Array.from(new Set(products.map((product) => product.brand)));
  const types = Array.from(new Set(products.map((product) => product.productType)));

  // URL query parameters are external input and are applied after hydration.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");
    if (requestedCategory && categories.some((item) => item.name === requestedCategory)) {
      setCategory(requestedCategory);
    }
    const requestedQuery = params.get("q");
    if (requestedQuery) setQuery(requestedQuery);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const results = products.filter((product) => {
      const matchesQuery =
        !normalizedQuery ||
        [product.name, product.brand, product.category, ...product.keywords]
          .join(" ").toLowerCase().includes(normalizedQuery);
      return (
        matchesQuery &&
        (category === "All" || product.category === category) &&
        (brand === "All" || product.brand === brand) &&
        (type === "All" || product.productType === type) &&
        (skinType === "All" || product.skinTypes?.includes(skinType)) &&
        product.price <= maxPrice
      );
    });
    if (sort === "low") results.sort((a, b) => a.price - b.price);
    if (sort === "high") results.sort((a, b) => b.price - a.price);
    if (sort === "newest") results.reverse();
    return results;
  }, [query, category, brand, type, skinType, maxPrice, sort]);

  const reset = () => {
    setCategory("All");
    setBrand("All");
    setType("All");
    setSkinType("All");
    setMaxPrice(5000);
    setQuery("");
  };

  const filters = (
    <div className="filter-groups">
      <label className="filter-label">Category
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>All</option>{categories.map((item) => <option key={item.name}>{item.name}</option>)}
        </select>
      </label>
      <label className="filter-label">Brand
        <select value={brand} onChange={(event) => setBrand(event.target.value)}>
          <option>All</option>{brands.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="filter-label">Product type
        <select value={type} onChange={(event) => setType(event.target.value)}>
          <option>All</option>{types.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="filter-label">Skin type
        <select value={skinType} onChange={(event) => setSkinType(event.target.value)}>
          <option>All</option>
        </select>
        <span className="filter-hint">Only verified product data will appear here.</span>
      </label>
      <label className="filter-label price-filter">Maximum price <span>Rs. {maxPrice.toLocaleString("en-IN")}</span>
        <input type="range" min="0" max="5000" step="100" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} />
      </label>
      <button className="reset-filters" onClick={reset}>Clear all filters</button>
    </div>
  );

  return (
    <section className="catalog">
      <div className="catalog-toolbar">
        <p><strong>{filtered.length}</strong> sample products</p>
        <div className="catalog-tools">
          <button className="filter-toggle" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16} /> Filters</button>
          <label className="sort-control">Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </label>
        </div>
      </div>
      <div className="catalog-layout">
        <aside className="filter-sidebar"><h2>Refine your edit</h2>{filters}</aside>
        <div className="catalog-results">
          <div className="catalog-search">
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, brand, category..." aria-label="Search sample products" />
            {query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button>}
          </div>
          {filtered.length ? (
            <div className="product-grid">
              {filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
            </div>
          ) : (
            <div className="empty-results"><span className="eyebrow">Nothing here just yet</span><h2>No matches found</h2><p>Try a different search or clear some filters to explore the sample catalog.</p><button className="button button-outline" onClick={reset}>Clear filters</button></div>
          )}
        </div>
      </div>
      {filtersOpen && (
        <div className="filter-overlay" role="presentation" onClick={() => setFiltersOpen(false)}>
          <aside className="filter-drawer" role="dialog" aria-modal="true" aria-label="Product filters" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-heading"><h2>Refine your edit</h2><button className="icon-button" aria-label="Close filters" onClick={() => setFiltersOpen(false)}><X size={20} /></button></div>
            {filters}<button className="button button-primary drawer-done" onClick={() => setFiltersOpen(false)}>Show {filtered.length} products</button>
          </aside>
        </div>
      )}
    </section>
  );
}
