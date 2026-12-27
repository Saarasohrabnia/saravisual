import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container not-found">
        <p className="not-found__code">۴۰۴</p>
        <h1 className="page-hero__title">این صفحه پیدا نشد</h1>
        <p className="section-text" style={{ margin: '0 auto 24px' }}>
          صفحه‌ای که دنبال آن هستید وجود ندارد یا جابه‌جا شده است.
        </p>
        <Link to="/" className="btn btn--primary">بازگشت به صفحه اصلی</Link>
      </div>
    </section>
  )
}
