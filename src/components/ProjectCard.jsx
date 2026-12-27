import { Link } from 'react-router-dom'
import { siteImages } from '../data/siteImages.js'

export default function ProjectCard({ project }) {
  return (
    <Link to={`/portfolio/${project.id}`} className="project-card">
      <div className="project-card__image-wrap">
        <img
          src={project.cover}
          alt={project.title}
          className="project-card__image"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = siteImages.fallback
          }}
        />
        <div className="project-card__overlay">
          <span className="project-card__view">مشاهده پروژه</span>
        </div>
      </div>
      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.shortDescription}</p>
      </div>
    </Link>
  )
}
