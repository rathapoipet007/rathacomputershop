import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import DeviceIcon from './DeviceIcon';
import {
  CartIcon,
  CheckIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from './Icons';
import './CartDrawer.css';

export default function CartDrawer({ onShop }) {
  const {
    items,
    totalItems,
    subtotal,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    if (!isOpen) setOrdered(false);
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeCart]);

  const handleCheckout = () => {
    clearCart();
    setOrdered(true);
  };

  const handleContinue = () => {
    setOrdered(false);
    closeCart();
    if (onShop) onShop();
  };

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'is-open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer ${isOpen ? 'is-open' : ''}`}
        aria-label="កន្ត្រកទំនិញ"
        aria-hidden={!isOpen}
      >
        <div className="cart-head">
          <h2>
            <CartIcon size={20} />
            កន្ត្រកទំនិញ
            {totalItems > 0 && (
              <span className="cart-head__count">{totalItems}</span>
            )}
          </h2>
          <button
            type="button"
            className="cart-close"
            onClick={closeCart}
            aria-label="បិទកន្ត្រក"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {ordered ? (
          <div className="cart-success">
            <span className="cart-success__icon">
              <CheckIcon size={40} />
            </span>
            <h3>ការបញ្ជាទិញបានជោគជ័យ!</h3>
            <p>
              សូមអរគុណសម្រាប់ការគាំទ្រ។ ក្រុមការងាររបស់យើងនឹងទូរស័ព្ទបញ្ជាក់
              ការបញ្ជាទិញក្នុងរយៈពេល ២៤ ម៉ោង។
            </p>
            <button type="button" className="btn btn-primary" onClick={handleContinue}>
              បន្តទិញទំនិញ
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon">
              <CartIcon size={38} />
            </span>
            <h3>កន្ត្រករបស់អ្នកទទេ</h3>
            <p>សូមជ្រើសរើសផលិតផលដែលអ្នកចូលចិត្ត ហើយបន្ថែមទៅកន្ត្រក។</p>
            <button type="button" className="btn btn-primary" onClick={handleContinue}>
              ទិញទំនិញឥឡូវនេះ
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(({ product, qty }) => (
                <div className="cart-item" key={product.id}>
                  <span
                    className={`cart-item__visual cart-item__visual--${product.category}`}
                  >
                    <DeviceIcon name={product.icon} size={44} />
                  </span>
                  <div className="cart-item__info">
                    <div className="cart-item__name">{product.name}</div>
                    <div className="cart-item__price">
                      {formatPrice(product.price)}
                    </div>
                    <div className="cart-item__row">
                      <div className="qty qty--sm">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, qty - 1)}
                          aria-label="បន្ថយចំនួន"
                        >
                          <MinusIcon size={13} />
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, qty + 1)}
                          aria-label="បង្កើនចំនួន"
                        >
                          <PlusIcon size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeItem(product.id)}
                        aria-label={`លុប ${product.name}`}
                      >
                        <TrashIcon size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-foot">
              <div className="cart-summary">
                <div className="cart-summary__row">
                  <span>សរុបទំនិញ</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="cart-summary__row">
                  <span>ការដឹកជញ្ជូន</span>
                  <span className="cart-summary__free">ឥតគិតថ្លៃ</span>
                </div>
                <div className="cart-summary__row cart-summary__row--total">
                  <span>តម្លៃសរុប</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
              </div>
              <button type="button" className="btn btn-primary" onClick={handleCheckout}>
                បង់ប្រាក់
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
