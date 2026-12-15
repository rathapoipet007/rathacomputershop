import { useCart } from '../context/CartContext';
import { getCategoryById } from '../data/products';
import { discountPercent, formatPrice } from '../utils/format';
import DeviceIcon from './DeviceIcon';
import { CartIcon, Stars } from './Icons';
import './ProductCard.css';

const HOT_BADGES = ['ពេញនិយម', 'លក់ដាច់'];

export default function ProductCard({ product, onView }) {
  const { addItem } = useCart();
  const category = getCategoryById(product.category);
  const discount = discountPercent(product);

  return (
    <article className="product-card">
      <button
        type="button"
        className={`product-card__visual product-card__visual--${product.category}`}
        onClick={() => onView(product.id)}
        aria-label={`មើលព័ត៌មានលម្អិត ${product.name}`}
      >
        {product.badge && (
          <span
            className={`product-card__badge ${
              HOT_BADGES.includes(product.badge) ? 'product-card__badge--hot' : ''
            }`}
          >
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="product-card__discount">-{discount}%</span>
        )}
        <span className="product-card__icon">
          <DeviceIcon name={product.icon} size={96} />
        </span>
      </button>

      <div className="product-card__body">
        <span className="product-card__cat">{category?.name}</span>
        <button
          type="button"
          className="product-card__name"
          onClick={() => onView(product.id)}
        >
          {product.name}
        </button>

        <div className="product-card__rating">
          <Stars rating={product.rating} size={12} />
          <span>
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="product-card__specs">
          {product.shortSpecs.map((spec) => (
            <span className="spec-chip" key={spec}>
              {spec}
            </span>
          ))}
        </div>

        <div className="product-card__footer">
          <div className="product-card__price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && (
              <span className="product-card__old">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            className="product-card__add"
            onClick={() => addItem(product.id)}
            aria-label={`បន្ថែម ${product.name} ទៅកន្ត្រក`}
            title="បន្ថែមទៅកន្ត្រក"
          >
            <CartIcon size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
