import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { siteImages } from '../data/siteImages.js'

const values = [
  { title: 'خلاقیت هدفمند', text: 'زیبایی زمانی ارزش دارد که در خدمت پیام برند باشد.' },
  { title: 'نظم و تعهد', text: 'برنامه‌ریزی دقیق و تحویل منظم، بخشی از حرفه‌ای بودن است.' },
  { title: 'هماهنگی بصری', text: 'هر جزئیات کوچک روی تصویر کلی برند اثر می‌گذارد.' },
  { title: 'رشد همراه شما', text: 'هدف من ساختن حضوری پایدار و قابل اعتماد برای برند شماست.' },
]

const tools = ['Instagram', 'CapCut', 'Canva', 'Photoshop', 'Premiere', 'Figma']

const focusAreas = [
  'تولید محتوای ویدیویی (ریل، تبلیغاتی، معرفی برند)',
  'تدوین ویدیو، اصلاح رنگ و صداگذاری',
  'تولید محتوای بصری برای اینستاگرام',
  'طراحی هویت بصری یکپارچه برای برندها'
]

export default function About() {
  const [profileOk, setProfileOk] = useState(true)

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">درباره من</span>
          <h1 className="page-hero__title">من سارا هستم؛ خالق محتوای ویدیویی و بصری.</h1>
          <p className="page-hero__text">
            اینجا جایی است که خلاقیت، نظم و استراتژی کنار هم قرار می‌گیرند تا برند شما بهتر دیده شود.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-layout">
          <div className="about-layout__image">
            <img
              src={siteImages.aboutWorkspace}
              alt="فضای کاری تولید محتوای ویدیویی"
              loading="lazy"
              onError={(e) => { e.currentTarget.src = siteImages.fallback }}
            />
          </div>
          <div className="about-layout__content">
            <span className="eyebrow">داستان من</span>
            <h2 className="section-title section-title--right">از علاقه به تصویر تا ساختن برندها</h2>
            <p className="section-text section-text--right">
              من سارا، تولیدکننده محتوای ویدیویی و بصری هستم و به خلق تصاویر و ویدیوهایی علاقه‌مندم که
              پیام برند را شفاف و جذاب منتقل می‌کنند. مسیر کاری من از علاقه به روایت تصویری شروع شد و
              به تولید محتوا برای کسب‌وکارها و شبکه‌های اجتماعی رسید.
            </p>
            <p className="section-text section-text--right">
              در SaraVisual باور من این است که محتوای خوب فقط «زیبا» نیست؛ باید هدفمند باشد،
              پیام درست را منتقل کند و حس اعتماد در مخاطب بسازد. به همین دلیل در هر پروژه،
              قبل از تولید، به شناخت برند، مخاطب و هدف محتوا اهمیت می‌دهم.
            </p>
            <p className="section-text section-text--right">
              این وب‌سایت به عنوان نمونه‌کار شخصی من طراحی شده و نمایش‌دهنده رویکرد کاری من
              در تولید محتوای ویدیویی، تدوین و طراحی هویت بصری است.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container about-profile">
          <div className="about-profile__photo">
            {profileOk ? (
              <img
                src={siteImages.profile}
                alt="پرتره سارا - SaraVisual"
                className="about-profile__img"
                onError={() => setProfileOk(false)}
              />
            ) : (
              <div className="profile-placeholder" aria-label="جایگاه تصویر پرتره">
                <div className="profile-placeholder__inner">
                  <span className="profile-placeholder__icon">◌</span>
                  <span className="profile-placeholder__title">تصویر من</span>
                  <span className="profile-placeholder__hint">جایگاه آماده برای عکس پرتره</span>
                </div>
              </div>
            )}
          </div>
          <div className="about-profile__content">
            <span className="eyebrow">معرفی شخصی</span>
            <h2 className="section-title section-title--right">سارا، سازنده محتوای بصری برند شما</h2>
            <p className="section-text section-text--right">
              من در زمینه تولید محتوای ویدیویی و بصری فعالیت می‌کنم و تمرکزم روی ساخت محتوایی است
              که هم حرفه‌ای دیده شود و هم با شخصیت برند هماهنگ باشد. از ایده‌پردازی تا تدوین و آماده‌سازی
              خروجی نهایی، سعی می‌کنم هر محتوا یک روایت منسجم و اثرگذار داشته باشد.
            </p>
            <ul className="check-list">
              {focusAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="ارزش‌های کاری"
            title="اصولی که در کارم دنبال می‌کنم"
            text="کیفیت یک همکاری خوب از دیدگاه و تعهد شروع می‌شود."
          />
          <div className="values-grid">
            {values.map((v) => (
              <div className="value-card" key={v.title}>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__text">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container about-tools">
          <div className="about-tools__content">
            <span className="eyebrow">مهارت‌ها و ابزارها</span>
            <h2 className="section-title section-title--right">ابزارهایی که با آن‌ها خلق می‌کنم</h2>
            <p className="section-text section-text--right">
              برای تولید محتوا از ابزارهای روز و کاربردی استفاده می‌کنم تا خروجی کار هم از نظر
              کیفیت و هم از نظر سرعت در سطح مناسبی باشد.
            </p>
            <div className="tags">
              {tools.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="about-tools__panel">
            <div className="skill-list">
              <div className="skill">
                <div className="skill__head"><span>تولید محتوای ویدیویی</span><span>۹۰٪</span></div>
                <div className="skill__bar"><span style={{ width: '90%' }}></span></div>
              </div>
              <div className="skill">
                <div className="skill__head"><span>تدوین و اصلاح رنگ</span><span>۸۸٪</span></div>
                <div className="skill__bar"><span style={{ width: '88%' }}></span></div>
              </div>
              <div className="skill">
                <div className="skill__head"><span>طراحی هویت بصری</span><span>۸۵٪</span></div>
                <div className="skill__bar"><span style={{ width: '85%' }}></span></div>
              </div>
              <div className="skill">
                <div className="skill__head"><span>برنامه‌ریزی تقویم محتوایی</span><span>۸۵٪</span></div>
                <div className="skill__bar"><span style={{ width: '85%' }}></span></div>
              </div>
            </div>
            <p className="muted note">* درصدها نمایانگر سطح مهارت فردی هستند و جنبه نمونه‌کار دارند.</p>
          </div>
        </div>
      </section>
    </>
  )
}
