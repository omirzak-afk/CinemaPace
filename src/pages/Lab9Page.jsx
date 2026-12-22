import { useCallback, useMemo, useState } from 'react';
import Search from '../components/lab9/Search';
import Counter from '../components/lab9/Counter';
import ProductStats from '../components/lab9/ProductStats';
import ProductList from '../components/lab9/ProductList';
import { getProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { useDebounce } from '../hooks/useDebounce';

export default function Lab9Page() {
  const [count, setCount] = useState(0);
  const [size, setSize] = useState(20);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const query = useDebounce(search, 300);
  const products = useMemo(() => getProducts(size), [size]);
  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products]);
  const filtered = useMemo(() => {
    const result = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase().trim()) && (category === 'All' || p.category === category));
    if (sort === 'price-asc') result.sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a,b) => b.price - a.price);
    if (sort === 'rating-desc') result.sort((a,b) => b.rating - a.rating);
    return result;
  }, [products, query, category, sort]);
  const { addToCart } = useCart();
  const handleAdd = useCallback(p => addToCart({ ...p, id: `lab9-${p.id}`, title: p.name }), [addToCart]);
  const increment = useCallback(() => setCount(n => n + 1), []);
  const decrement = useCallback(() => setCount(n => n - 1), []);
  return <section><p className="cp-eyebrow">LAB 9 · PERFORMANCE</p><h1>Оптимизация React</h1><p className="cp-intro">React.memo, useMemo и useCallback на примере товаров кинотеатра.</p>
    <div className="cp-hero-actions" style={{marginBottom:20}}><Counter count={count} onIncrement={increment} onDecrement={decrement}/><button className="cp-secondary" onClick={() => {setSize(s => s === 20 ? 1000 : 20); setCategory('All');}}>Товаров: {size} · переключить</button></div>
    <Search searchQuery={search} onSearchChange={setSearch} selectedCategory={category} onCategoryChange={setCategory} categories={categories} sortBy={sort} onSortChange={setSort}/>
    <ProductStats products={filtered}/><ProductList products={filtered} onAddToCart={handleAdd}/></section>;
}
