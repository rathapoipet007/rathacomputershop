import { CATEGORIES, PRODUCTS } from '../data/products';
import DeviceIcon from './DeviceIcon';
import './CategorySection.css';

export default function CategorySection({ activeCategory, onSelect }) {
  const categories = CATEGORIES.filter((category) => category.id !== 'all');

  return (
    <section className="section categories-section" id="categories">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">ប្រភេទទំនិញ</span>
          <h2 className="section-title">ស្វែងរកតាមប្រភេទ</h2>
          <p className="section-sub">
            ជ្រើសរើសប្រភេទដែលអ្នកចង់បាន ដើម្បីមើលផលិតផលដែលសមស្របនឹងតម្រូវការរបស់អ្នក។
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category) => {
            const count = PRODUCTS.filter(
              (product) => product.category === category.id
            ).length;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                className={`cat-card ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelect(category.id)}
                aria-pressed={isActive}
              >
                <span className="cat-card__icon">
                  <DeviceIcon name={category.icon} size={30} />
                </span>
                <span className="cat-card__name">{category.name}</span>
                <span className="cat-card__desc">{category.desc}</span>
                <span className="cat-card__count">{count} ផលិតផល</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
