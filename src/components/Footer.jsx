import { CATEGORIES } from '../data/products';
import {
  ClockIcon,
  FacebookIcon,
  FlagKhIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TelegramIcon,
  YoutubeIcon,
} from './Icons';
import './Footer.css';

export default function Footer({ onNavigate, onSelectCategory }) {
  const categories = CATEGORIES.filter((category) => category.id !== 'all');
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__top">
          <div>
            <button
              type="button"
              className="brand footer__brand"
              onClick={() => onNavigate('home')}
            >
              <span className="brand__mark" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
              </span>
              <span className="brand__text">
                <span className="brand__name">រដ្ឋា កុំព្យូទ័រ</span>
                <span className="brand__tag"> RATHA Computer Shop</span>
              </span>
            </button>
            <p className="footer__about">
              រដ្ឋាកុំព្យូទ័រ គឺជាហាងលក់កុំព្យូទ័រយួរដៃ កុំព្យូទ័រលើតុ ហ្គេមមីង
              អេក្រង់ និងគ្រឿងបន្លាស់គ្រប់ប្រភេទ ដោយផ្តោតលើគុណភាព តម្លៃសមរម្យ
              និងសេវាកម្មរហ័សទាន់ចិត្ត។
            </p>
            <div className="footer__social">
              <a href="#contact" className="footer__social-btn" aria-label="Facebook" title="Facebook">
                <FacebookIcon size={16} />
              </a>
              <a href="#contact" className="footer__social-btn" aria-label="Telegram" title="Telegram">
                <TelegramIcon size={16} />
              </a>
              <a href="#contact" className="footer__social-btn" aria-label="YouTube" title="YouTube">
                <YoutubeIcon size={17} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer__title">ប្រភេទទំនិញ</h3>
            <ul className="footer__list">
              {categories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={() => onSelectCategory(category.id)}
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__title">ព័ត៌មាន</h3>
            <ul className="footer__list">
              <li>
                <button type="button" className="footer__link" onClick={() => onNavigate('home')}>
                  អំពីយើង
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => onNavigate('products')}>
                  ផលិតផលទាំងអស់
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => onNavigate('categories')}>
                  ប្រភេទទំនិញ
                </button>
              </li>
              <li>
                <button type="button" className="footer__link" onClick={() => onNavigate('home')}>
                  គោលការណ៍ធានា និងដឹកជញ្ជូន
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__title">ទំនាក់ទំនង</h3>
            <ul className="footer__contact">
              <li>
                <span className="footer__contact-ico" aria-hidden="true"><MapPinIcon size={15} /></span>
                <span>ផ្លូវ, ភូមិ បាលិលេយ្យ២, សង្កាត់ប៉ោយប៉ែត, ក្រុងប៉ោយប៉ែត, ខេត្តបន្ទាយមានជ័យ, ប្រទេសកម្ពុជា</span>
              </li>
              <li>
                <span className="footer__contact-ico" aria-hidden="true"><PhoneIcon size={15} /></span>
                <a href="tel:012345678">+855 88 43 43 456</a>
              </li>
              <li>
                <span className="footer__contact-ico" aria-hidden="true"><MailIcon size={15} /></span>
                <a href="mailto:rathapoipet007@gmail.com">rathapoipet007@gmail.com</a>
              </li>
              <li>
                <span className="footer__contact-ico" aria-hidden="true"><ClockIcon size={15} /></span>
                <span>ច័ន្ទ - សៅរ៍ : ៨:០០ ព្រឹក - ៨:០០ ល្ងាច</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} រដ្ឋាកុំព្យូទ័រ។ រក្សាសិទ្ធិគ្រប់យ៉ាង។</span>
          <span className="footer__made">
            រចនាដោយក្តីស្រឡាញ់នៅកម្ពុជា
            <FlagKhIcon size={18} />
          </span>
        </div>
      </div>
    </footer>
  );
}
