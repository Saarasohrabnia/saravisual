import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import { siteImages } from '../data/siteImages.js'

const services = [
  {
    icon: '▣',
    title: 'تولید محتوای ویدیویی',
    desc: 'ساخت ریلز، ویدیوهای تبلیغاتی، معرفی برند و محتوای کوتاه و اثرگذار برای شبکه‌های اجتماعی.',
    items: ['ساخت ریلز و ویدیوهای کوتاه', 'ویدیوی تبلیغاتی و معرفی برند', 'محتوای ویدیویی مناسب شبکه‌های اجتماعی'],
    image: siteImages.services.videoProduction,
    imageAlt: 'تولید محتوای ویدیویی و فیلم‌برداری'
  },
  {
    icon: '✦',
    title: 'تدوین ویدیو',
    desc: 'تدوین حرفه‌ای ویدیوها با توجه به ریتم، هدف محتوا و هویت برند شما.',
    items: ['تدوین حرفه‌ای و منظم', 'اصلاح رنگ و نور', 'صداگذاری و آماده‌سازی خروجی نهایی'],
    image: siteImages.services.videoEditing,
    imageAlt: 'تدوین ویدیو و میز تدوین'
  },
  {
    icon: '◎',
    title: 'تولید محتوای اینستاگرام',
    desc: 'طراحی پست، استوری و محتوای بصری هماهنگ برای ساخت یک صفحه جذاب و حرفه‌ای.',
    items: ['طراحی پست اسلایدی و تک‌تصویری', 'طراحی استوری تعاملی و هماهنگ', 'تولید محتوای بصری متناسب با برند'],
    image: siteImages.services.instagramContent,
    imageAlt: 'تولید محتوای اینستاگرام'
  },
  {
    icon: '◔',
    title: 'مدیریت و برنامه‌ریزی محتوا',
    desc: 'تدوین تقویم محتوایی و برنامه‌ریزی انتشار برای حضور منظم و هدفمند در فضای دیجیتال.',
    items: ['تدوین تقویم محتوایی', 'برنامه‌ریزی زمان‌بندی انتشار', 'ایده‌پردازی برای محتوای آینده'],
    image: siteImages.services.contentPlanning,
    imageAlt: 'برنامه‌ریزی و مدیریت محتوا'
  },
  {
    icon: '◈',
    title: 'طراحی هویت بصری',
    desc: 'ایجاد سبک بصری یکپارچه و متناسب با برند تا تصویر شما در ذهن مخاطب ماندگار شود.',
    items: ['تعریف سبک بصری و پالت رنگی', 'طراحی قالب‌های ثابت و هماهنگ', 'یکدست‌سازی ظاهر صفحه و محتوا'],
    image: siteImages.services.visualIdentity,
    imageAlt: 'طراحی هویت بصری برند'
  },
  {
    icon: '◉',
    title: 'عکاسی و تولید محتوای تبلیغاتی',
    desc: 'عکاسی و تولید محتوای تبلیغاتی برای معرفی جذاب و حرفه‌ای محصولات و خدمات شما.',
    items: ['عکاسی محصول و محتوای تبلیغاتی', 'نورپردازی و قاب‌بندی حرفه‌ای', 'آماده‌سازی محتوا برای انتشار و تبلیغ'],
    image: siteImages.services.photographyAds,
    imageAlt: 'عکاسی و تولید محتوای تبلیغاتی'
  }
]

const process = [
  { step: '۰۱', title: 'شناخت و گفتگو', text: 'ابتدا با اهداف، مخاطب و سبک برند شما آشنا می‌شوم.' },
  { step: '۰۲', title: 'ایده‌پردازی و برنامه', text: 'مسیر محتوا، سبک بصری و تقویم انتشار مشخص می‌شود.' },
  { step: '۰۳', title: 'طراحی و تولید', text: 'محتوا با دقت طراحی و آماده انتشار می‌شود.' },
  { step: '۰۴', title: 'بازبینی و تحویل', text: 'خروجی نهایی با هماهنگی شما تحویل و آماده استفاده می‌شود.' },
]

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">خدمات</span>
          <h1 className="page-hero__title">خدماتی که برای رشد حضور شما ارائه می‌دهم</h1>
          <p className="page-hero__text">
            از تولید ویدیو تا طراحی هویت بصری، همه‌چیز با یک نگاه حرفه‌ای و هماهنگ انجام می‌شود.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid services-grid--full">
            {services.map((s) => (
              <div className="service-card service-card--detailed" key={s.title}>
                <div className="service-card__media">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = siteImages.fallback }}
                  />
                </div>
                <div className="service-card__body">
                  <div className="service-card__icon">{s.icon}</div>
                  <h3 className="service-card__title">{s.title}</h3>
                  <p className="service-card__desc">{s.desc}</p>
                  <ul className="service-card__list">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="روند همکاری"
            title="مسیر کار چگونه پیش می‌رود؟"
            text="یک فرآیند ساده و شفاف برای اینکه نتیجه نهایی دقیقاً همان چیزی باشد که برند شما نیاز دارد."
          />
          <div className="process-grid">
            {process.map((p) => (
              <div className="process-card" key={p.step}>
                <span className="process-card__step">{p.step}</span>
                <h3 className="process-card__title">{p.title}</h3>
                <p className="process-card__text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner cta-banner--compact">
            <div className="cta-banner__content">
              <h2 className="cta-banner__title">خدمتی که نیاز دارید را پیدا نکردید؟</h2>
              <p className="cta-banner__text">با من در میان بگذارید؛ می‌توانیم یک بسته متناسب با نیاز شما طراحی کنیم.</p>
            </div>
            <div className="cta-banner__action">
              <Link to="/contact" className="btn btn--primary">گفتگو درباره پروژه</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
