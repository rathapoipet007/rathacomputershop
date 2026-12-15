import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { getCategoryById } from '../data/products';
import { discountPercent, formatPrice } from '../utils/format';
import DeviceIcon from './DeviceIcon';
import ProductCard from './ProductCard';
import {
  ArrowLeftIcon,
  CartIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  Stars,
  TruckIcon,
  WalletIcon,
} from './Icons';
import './ProductDetail.css';

export default function ProductDetail({ product, related, onBack, onView }) {
  const { addItem, openCart } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product.id]);

  const category = getCategoryById(product.category);
  const discount = discountPercent(product);
  const save = product.oldPrice ? product.oldPrice - product.price : 0;

  const handleAdd = () => {
    addItem(product.id, qty);
    openCart();
  };

  return (
    <main className="detail">
      <div className="container">
        <div className="breadcrumb">
          <button type="button" onClick={onBack}>
            ទំព័រដើម
          </button>
          <span>/</span>
          <span>{category?.name}</span>
          <span>/</span>
          <span className="breadcrumb__current">{product.name}</span>
        </div>

        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowLeftIcon size={16} /> ត្រឡប់ក្រោយ
        </button>

        <div className="detail-grid">
          <div className={`detail-visual detail-visual--${product.category}`}>
            <div className="detail-visual__glow" aria-hidden="true" />
            {product.badge && (
              <span className="detail-visual__badge">{product.badge}</span>
            )}
            {discount > 0 && (
              <span className="detail-visual__discount">-{discount}%</span>
            )}
            <span className="detail-visual__icon">
              <DeviceIcon name={product.icon} size={190} />
            </span>
          </div>

          <div className="detail-info">
            <span className="eyebrow">{category?.name}</span>
            <h1>{product.name}</h1>

            <div className="detail-rating">
              <Stars rating={product.rating} size={14} />
              <strong>{product.rating}</strong>
              <span>({product.reviews} ការវាយតម្លៃ)</span>
            </div>

            <div className="detail-price">
              <strong>{formatPrice(product.price)}</strong>
              {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
              {discount > 0 && <span className="save">សន្សំ {formatPrice(save)}</span>}
            </div>

            <p className="detail-desc">{product.description}</p>

            <div className="detail-buy">
              <div className="qty">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="បន្ថយចំនួន"
                >
                  <MinusIcon />
                </button>
                <span aria-live="polite">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  aria-label="បង្កើនចំនួន"
                >
                  <PlusIcon />
                </button>
              </div>
              <button type="button" className="btn btn-primary" onClick={handleAdd}>
                <CartIcon size={18} /> បន្ថែមទៅកន្ត្រក
              </button>
            </div>

            <div className="detail-stock">
              <span className="stock-dot" />
              មានក្នុងស្តុក {product.stock} គ្រឿង
              <span className="detail-stock__warranty">• {product.warranty}</span>
            </div>

            <div className="detail-perks">
              <div className="perk">
                <TruckIcon size={18} />
                <span>ដឹកជញ្ជូនឥតគិតថ្លៃ</span>
              </div>
              <div className="perk">
                <ShieldIcon size={18} />
                <span>{product.warranty}</span>
              </div>
              <div className="perk">
                <WalletIcon size={18} />
                <span>បង់ប្រាក់ពេលទទួលទំនិញ</span>
              </div>
            </div>
          </div>
        </div>

        <section className="detail-specs">
          <h2 className="detail-specs__title">លក្ខណៈបច្ចេកទេស</h2>
          <div className="specs-table">
            {product.specs.map((spec) => (
              <div className="specs-row" key={spec.label}>
                <span>{spec.label}</span>
                <strong>{spec.value}</strong>
              </div>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="related">
            <div className="section-head">
              <span className="eyebrow">អ្នកប្រហែលជាចូលចិត្ត</span>
              <h2 className="section-title">ផលិតផលដូចគ្នា</h2>
            </div>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} onView={onView} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
