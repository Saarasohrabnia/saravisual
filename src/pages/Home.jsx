import { Link } from 'react-router-dom'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'
import { siteImages } from '../data/siteImages.js'

const services = [
  {
    icon: '◎',
    title: 'تولید محتوای ویدیویی',
    desc: 'ساخت ریلز و ویدیوهای تبلیغاتی کوتاه با نگاه حرفه‌ای و هماهنگ با برند شما.'
  },
  {
    icon: '✦',
    title: 'تدوین و آماده‌سازی ویدیو',
    desc: 'تدوین دقیق، اصلاح رنگ و صداگذاری برای خروجی‌ای آماده انتشار.'
  },
  {
    icon: '◈',
    title: 'مدیریت و هویت بصری',
    desc: 'برنامه‌ریزی محتوا و طراحی هویت بصری یکپارچه برای حضور حرفه‌ای در شبکه‌های اجتماعی.'
  }
]

const stats = [
  { value: '۳+', label: 'نمونه‌کار منتخب' },
  { value: '۶+', label: 'نوع خدمت تخصصی' },
  { value: '۱۰۰٪', label: 'تعهد به کیفیت' },
  { value: '۲۴س', label: 'پاسخ‌گویی اولیه' }
]

export default function Home() {
  const [profileOk, setProfileOk] = useState(true)

  return (
    <>
      <section className="hero">
        <div className="hero__glow hero__glow--a" aria-hidden="true"></div>
        <div className="hero__glow hero__glow--b" aria-hidden="true"></div>
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="eyebrow">تولید محتوای ویدیویی و بصری</span>
            <h1 className="hero__title">
              برند شما را
              <span className="text-gradient"> دیده‌شدنی </span>
              می‌کنم.
            </h1>
            <p className="hero__lead">
              من سارا هستم؛ متخصص تولید محتوای ویدیویی و بصری. به برندها کمک می‌کنم با ویدیوهای حرفه‌ای،
              تدوین دقیق و محتوای منظم، تصویری ماندگار در ذهن مخاطب بسازند.
            </p>
            <div className="hero__actions">
              <Link to="/portfolio" className="btn btn--primary">مشاهده نمونه‌کارها</Link>
              <Link to="/contact" className="btn btn--ghost">در تماس باشید</Link>
            </div>
            <div className="hero__trust">
              <div className="hero__avatars" aria-hidden="true">
                {profileOk ? (
                  <img
                    src={siteImages.profile}
                    alt="سارا"
                    className="hero__avatar-img"
                    onError={() => setProfileOk(false)}
                  />
                ) : (
                  <span className="hero__avatar-fallback">س</span>
                )}
                <span>A</span><span>B</span>
              </div>
              <p>همراه برندها برای ساخت حضوری حرفه‌ای در فضای دیجیتال</p>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__frame">
              <div className="hero__frame-top">
                <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                <span className="hero__frame-label">saravisual.studio</span>
              </div>
              <div className="hero__media">
                <img
                  src={siteImages.heroStudio}
                  alt="فضای تولید محتوای ویدیویی و فیلم‌برداری"
                  className="hero__media-img"
                  loading="eager"
                  onError={(e) => { e.currentTarget.src = siteImages.fallback }}
                />
                <div className="hero__media-overlay">
                  <div className="hero__mock-badge">SaraVisual Studio</div>
                  <h2>خلق ویدیوهایی که برند را روایت می‌کنند</h2>
                  <p>ویدیو • تدوین • تولید محتوا</p>
                </div>
              </div>
            </div>
            <div className="hero__floating hero__floating--a">
              <strong>+ تولید ویدیویی</strong>
              <span>مناسب شبکه‌های اجتماعی</span>
            </div>
            <div className="hero__floating hero__floating--b">
              <strong>تدوین حرفه‌ای</strong>
              <span>ریتم، رنگ و جزئیات</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-bar__inner">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="خدمات"
            title="چطور به برند شما کمک می‌کنم؟"
            text="از ایده تا اجرا، کنار شما هستم تا محتوایی بسازیم که هم زیبا باشد و هم نتیجه بدهد."
          />
          <div className="services-grid">
            {services.map((s) => (
              <div className="service-card" key={s.title}>
                <div className="service-card__icon">{s.icon}</div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="section__cta">
            <Link to="/services" className="btn btn--ghost">مشاهده همه خدمات</Link>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container about-preview">
          <div className="about-preview__image">
            <img
              src={siteImages.aboutWorkspace}
              alt="فضای کاری تولید محتوای ویدیویی"
              loading="lazy"
              onError={(e) => { e.currentTarget.src = siteImages.fallback }}
            />
            <div className="about-preview__badge">
              <span className="about-preview__badge-big">Sara</span>
              <span>خالق محتوای ویدیویی</span>
            </div>
          </div>
          <div className="about-preview__content">
            <span className="eyebrow">درباره من</span>
            <h2 className="section-title section-title--right">داستان پشت SaraVisual</h2>
            <p className="section-text section-text--right">
              من سارا هستم، عاشق تصویر و روایت بصری. باور دارم هر برندی یک داستان منحصربه‌فرد دارد
              و وظیفه من این است که این داستان را از طریق ویدیو و محتوای بصری حرفه‌ای به مخاطب منتقل کنم.
            </p>
            <p className="section-text section-text--right">
              در SaraVisual تمرکز من روی ساخت محتوایی است که هم از نظر بصری چشم‌نواز باشد و هم
              با اهداف کسب‌وکار شما هم‌راستا باشد.
            </p>
            <ul className="check-list">
              <li>تولید ویدیو و تدوین با جزئیات دقیق</li>
              <li>محتوای هدفمند و قابل برنامه‌ریزی</li>
              <li>تعهد به کیفیت و هویت بصری یکپارچه</li>
            </ul>
            <Link to="/about" className="btn btn--primary">بیشتر درباره من</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="نمونه‌کارها"
            title="پروژه‌هایی که با دقت ساخته شده‌اند"
            text="گزیده‌ای از پروژه‌های تولید محتوا و طراحی بصری. هر پروژه با هدف مشخص و نگاه حرفه‌ای انجام شده است."
          />
          <div className="projects-grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          <div className="section__cta">
            <Link to="/portfolio" className="btn btn--ghost">دیدن همه نمونه‌کارها</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__content">
              <span className="eyebrow">آماده شروع هستید؟</span>
              <h2 className="cta-banner__title">بیایید برای برند شما یک تصویر حرفه‌ای بسازیم.</h2>
              <p className="cta-banner__text">
                اگر به دنبال محتوایی منظم، زیبا و اثرگذار هستید، خوشحال می‌شوم درباره پروژه شما صحبت کنیم.
              </p>
            </div>
            <div className="cta-banner__action">
              <Link to="/contact" className="btn btn--primary btn--lg">ثبت درخواست همکاری</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
