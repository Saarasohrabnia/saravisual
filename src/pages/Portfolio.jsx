import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'

const categories = ['همه', ...Array.from(new Set(projects.map((p) => p.category)))]

export default function Portfolio() {
  const [active, setActive] = useState('همه')
  const filtered = active === 'همه' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">نمونه‌کارها</span>
          <h1 className="page-hero__title">پروژه‌هایی که داستان برندها را روایت می‌کنند</h1>
          <p className="page-hero__text">
            در این بخش می‌توانید نمونه‌هایی از پروژه‌های طراحی محتوا و هویت بصری را ببینید.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters" aria-label="فیلتر دسته‌بندی">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${active === cat ? 'is-active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="empty-state">پروژه‌ای در این دسته‌بندی یافت نشد.</p>
          )}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="نکته"
            title="هر پروژه، یک راه‌حل اختصاصی"
            text="نمونه‌کارهای این صفحه به عنوان پروژه‌های نمونه (دمو) برای نمایش سبک کاری و ساختار ارائه پروژه آماده شده‌اند."
          />
        </div>
      </section>
    </>
  )
}

