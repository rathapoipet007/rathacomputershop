import { useMemo, useState } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductsSection from './components/ProductsSection';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { CheckIcon } from './components/Icons';
import { PRODUCTS, getCategoryById } from './data/products';
import './App.css';

function Shop() {
  const { toast } = useCart();
  const [page, setPage] = useState({ name: 'home' });
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const categoryName = getCategoryById(product.category)?.name || '';
      const haystack = [
        product.name,
        product.description,
        categoryName,
        ...product.shortSpecs,
        ...product.specs.map((spec) => `${spec.label} ${spec.value}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const scrollToId = (id, delay = 90) => {
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, delay);
  };

  const goHome = (sectionId) => {
    setPage({ name: 'home' });
    if (sectionId && sectionId !== 'home') {
      scrollToId(sectionId);
    } else {
      window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
    }
  };

  const handleSelectCategory = (id) => {
    setActiveCategory(id);
    setQuery('');
    setPage({ name: 'home' });
    scrollToId('products', 90);
  };

  const handleSearch = (term) => {
    setQuery(term);
    setActiveCategory('all');
    setPage({ name: 'home' });
    scrollToId('products', 90);
  };

  const handleViewProduct = (id) => {
    setPage({ name: 'product', id });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const currentProduct =
    page.name === 'product' ? PRODUCTS.find((p) => p.id === page.id) : null;

  const related = useMemo(() => {
    if (!currentProduct) return [];
    const sameCategory = PRODUCTS.filter(
      (p) => p.category === currentProduct.category && p.id !== currentProduct.id
    );
    const others = PRODUCTS.filter(
      (p) => p.category !== currentProduct.category && p.id !== currentProduct.id
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [currentProduct]);

  const handleShopFromCart = () => {
    setPage({ name: 'home' });
    setActiveCategory('all');
    setQuery('');
    scrollToId('products', 120);
  };

  return (
    <div className="app">
      <Header
        onNavigate={goHome}
        onSelectCategory={handleSelectCategory}
        onSearch={handleSearch}
      />

      {currentProduct ? (
        <ProductDetail
          product={currentProduct}
          related={related}
          onBack={() => goHome('home')}
          onView={handleViewProduct}
        />
      ) : (
        <main>
          <Hero
            onShop={() => scrollToId('products')}
            onCategories={() => scrollToId('categories')}
          />
          <CategorySection
            activeCategory={activeCategory}
            onSelect={handleSelectCategory}
          />
          <ProductsSection
            products={visibleProducts}
            activeCategory={activeCategory}
            query={query}
            onSelectCategory={setActiveCategory}
            onClearQuery={() => setQuery('')}
            onResetFilters={() => {
              setQuery('');
              setActiveCategory('all');
            }}
            onView={handleViewProduct}
          />
        </main>
      )}

      <Footer onNavigate={goHome} onSelectCategory={handleSelectCategory} />

      <CartDrawer onShop={handleShopFromCart} />

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <span className="toast__icon" aria-hidden="true">
            <CheckIcon size={12} />
          </span>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Shop />
    </CartProvider>
  );
}
