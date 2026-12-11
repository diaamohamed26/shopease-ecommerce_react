import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../../data/products';
import ProductGrid from '../../components/products/ProductGrid';
import ProductFilter from '../../components/products/ProductFilter';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function Shop() {
  const [params] = useSearchParams();
  const initialCategory = params.get('category') || 'All';
  const search = params.get('search') || '';

  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory =
        category === 'All' || product.category.toLowerCase() === category.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'popular') result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
  }, [category, search, sort]);

  return (
    <main className="container page-content">
      <Breadcrumb current="Shop" />

      <div className="page-heading">
        <div>
          <span className="eyebrow">OUR COLLECTION</span>
          <h1>Discover Your Style</h1>
          <p>{filtered.length} products available</p>
        </div>

        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort By: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      <ProductFilter selected={category} onChange={setCategory} />

      <ProductGrid products={filtered} />
    </main>
  );
}
