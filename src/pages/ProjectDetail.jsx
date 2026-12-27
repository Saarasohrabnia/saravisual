import { useParams, Link } from 'react-router-dom'
import { getProjectById, projects } from '../data/projects.js'
import { siteImages } from '../data/siteImages.js'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = getProjectById(id)

  if (!project) {
    return (
      <section className="section">
        <div className="container not-found">
          <span className="eyebrow">پیدا نشد</span>
          <h1 className="page-hero__title">این پروژه پیدا نشد.</h1>
          <p className="section-text" style={{ margin: '0 auto 24px' }}>
            ممکن است آدرس را اشتباه وارد کرده باشید یا پروژه حذف شده باشد.
          </p>
          <Link to="/portfolio" className="btn btn--primary">بازگشت به نمونه‌کارها</Link>
        </div>
      </section>
    )
  }

  const others = projects.filter((p) => p.id !== project.id).slice(0, 2)

  return (
    <>
      <section className="page-hero page-hero--detail">
        <div className="container page-hero__inner">
          <Link to="/portfolio" className="back-link">← بازگشت به نمونه‌کارها</Link>
          <span className="eyebrow">{project.category}</span>
          <h1 className="page-hero__title">{project.title}</h1>
          <p className="page-hero__text">{project.shortDescription}</p>
        </div>
      </section>

      <section className="section">
        <div className="container project-detail">
          <div className="project-detail__hero-image">
            <img
              src={project.images[0]}
              alt={project.title}
              onError={(e) => {
                e.currentTarget.src = siteImages.fallback
              }}
            />
          </div>

          <div className="project-detail__meta">
            <div className="meta-item">
              <span className="meta-item__label">کارفرما</span>
              <span className="meta-item__value">{project.client}</span>
            </div>
            <div className="meta-item">
              <span className="meta-item__label">مدت زمان</span>
              <span className="meta-item__value">{project.duration}</span>
            </div>
            <div className="meta-item">
              <span className="meta-item__label">دسته‌بندی</span>
              <span className="meta-item__value">{project.category}</span>
            </div>
            <div className="meta-item meta-item--wide">
              <span className="meta-item__label">خدمات ارائه‌شده</span>
              <span className="meta-item__value">{project.services.join('، ')}</span>
            </div>
          </div>

          <div className="project-detail__content">
            <div className="detail-block">
              <h2 className="detail-block__title">معرفی پروژه</h2>
              <p className="detail-block__text">{project.overview}</p>
            </div>
            <div className="detail-grid">
              <div className="detail-block detail-block--card">
                <h3 className="detail-block__title">چالش</h3>
                <p className="detail-block__text">{project.challenge}</p>
              </div>
              <div className="detail-block detail-block--card">
                <h3 className="detail-block__title">راه‌حل</h3>
                <p className="detail-block__text">{project.solution}</p>
              </div>
            </div>
          </div>

          <div className="project-gallery">
            {project.images.slice(1).map((img, i) => (
              <div className="project-gallery__item" key={i}>
                <img
                  src={img}
                  alt={`${project.title} - تصویر ${i + 2}`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = siteImages.fallback
                  }}
                />
              </div>
            ))}
          </div>

          <div className="results-section">
            <div className="results-section__head">
              <span className="eyebrow">نتایج رشد و عملکرد</span>
              <h2 className="section-title section-title--right">خروجی و دستاوردهای پروژه</h2>
              <p className="section-text section-text--right">
                در این بخش، دستاوردهای کیفی پروژه و شاخص‌هایی که برای ارزیابی عملکرد بررسی شدند نمایش داده شده‌اند.
                اعداد عددی دقیق به گزارش تحلیلی هر برند بستگی دارد و در این نمونه به‌صورت کیفی ارائه شده‌اند.
              </p>
            </div>

            <div className="results-layout">
              <div className="results-card">
                <h3 className="results-card__title">دستاوردهای کلیدی</h3>
                <ul className="check-list check-list--light">
                  {project.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>

              <div className="metrics-grid">
                {project.metrics.map((m) => (
                  <div className="metric-card" key={m.label}>
                    <div className="metric-card__top">
                      <span className="metric-card__label">{m.label}</span>
                      <span className="metric-card__badge">شاخص پایش</span>
                    </div>
                    <div className="metric-card__bar" aria-hidden="true">
                      <span className="metric-card__fill"></span>
                    </div>
                    <p className="metric-card__note">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {others.length > 0 && (
            <div className="more-projects">
              <div className="more-projects__head">
                <h2 className="section-title section-title--right">پروژه‌های دیگر</h2>
                <Link to="/portfolio" className="inline-link">مشاهده همه</Link>
              </div>
              <div className="more-projects__grid">
                {others.map((p) => (
                  <Link to={`/portfolio/${p.id}`} className="mini-project" key={p.id}>
                    <img
                      src={p.cover}
                      alt={p.title}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = siteImages.fallback }}
                    />
                    <div className="mini-project__body">
                      <span className="mini-project__cat">{p.category}</span>
                      <h3 className="mini-project__title">{p.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
