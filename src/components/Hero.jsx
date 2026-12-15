import { FlameIcon, ShieldIcon, TruckIcon } from './Icons';
import './Hero.css';

export default function Hero({ onShop, onCategories }) {
  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <FlameIcon size={15} />
            បញ្ចុះតម្លៃរហូតដល់ 30% ខែនេះ
          </span>
          <h1 className="hero__title">
            កុំព្យូទ័រល្អៗ <br />
            សម្រាប់<span> អ្នកគ្រប់គ្នា</span>
          </h1>
          <p className="hero__text">
            រដ្ឋាកុំព្យូទ័រ ផ្តល់ជូនកុំព្យូទ័រយួរដៃ កុំព្យូទ័រលើតុ ហ្គេមមីង អេក្រង់
            និងគ្រឿងបន្លាស់គ្រប់ប្រភេទ ធានាផលិតផលពិត 100% ជាមួយសេវាដឹកជញ្ជូនឥតគិតថ្លៃ។
          </p>
          <div className="hero__actions">
            <button className="btn btn-white" type="button" onClick={onShop}>
              ទិញឥឡូវនេះ
            </button>
            <button className="btn btn-ghost-white" type="button" onClick={onCategories}>
              មើលប្រភេទទំនិញ
            </button>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>១,៥០០+</strong>
              <span>ផលិតផលក្នុងស្តុក</span>
            </div>
            <div className="hero__stat">
              <strong>៥,០០០+</strong>
              <span>អតិថិជនពេញចិត្ត</span>
            </div>
            <div className="hero__stat">
              <strong>១២ ខែ</strong>
              <span>ការធានាផលិតផល</span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__float hero__float--tl">
            <span className="hero__float-ico">
              <TruckIcon size={18} />
            </span>
            <span>
              ដឹកជញ្ជូនឥតគិតថ្លៃ
              <small>ក្នុងរាជធានីភ្នំពេញ</small>
            </span>
          </div>

          <div className="laptop-mock">
            <div className="laptop-mock__screen">
              <div className="laptop-mock__ui">
                <div className="mock-bar">
                  <span className="mock-dot" />
                  <span className="mock-dot" />
                  <span className="mock-dot" />
                  <span className="mock-pill" />
                </div>
                <div className="mock-hero">
                  <div className="mock-hero__text">
                    <span className="mock-line mock-line--lg" />
                    <span className="mock-line" />
                    <span className="mock-line mock-line--sm" />
                    <span className="mock-btn" />
                  </div>
                  <span className="mock-badge">-30%</span>
                </div>
                <div className="mock-grid">
                  <div className="mock-card">
                    <span className="mock-card__art" />
                    <span className="mock-line mock-line--sm" />
                    <span className="mock-price" />
                  </div>
                  <div className="mock-card">
                    <span className="mock-card__art" />
                    <span className="mock-line mock-line--sm" />
                    <span className="mock-price" />
                  </div>
                  <div className="mock-card">
                    <span className="mock-card__art" />
                    <span className="mock-line mock-line--sm" />
                    <span className="mock-price" />
                  </div>
                </div>
              </div>
            </div>
            <div className="laptop-mock__base" />
          </div>

          <div className="hero__float hero__float--br">
            <span className="hero__float-ico">
              <ShieldIcon size={18} />
            </span>
            <span>
              ធានា ១២ ខែ
              <small>ផលិតផលពិត 100%</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
