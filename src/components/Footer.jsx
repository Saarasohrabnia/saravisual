import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="brand brand--footer">
            <span className="brand__mark">SV</span>
            <span className="brand__name">
              <span className="brand__en">SaraVisual</span>
              <span className="brand__fa">سارا ویژوال</span>
            </span>
          </div>
          <p className="footer__tagline">
            ساختن تصویر حرفه‌ای برای برند شما، با محتوایی هدفمند و زیبا.
          </p>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">دسترسی سریع</h4>
          <ul className="footer__links">
            <li><Link to="/about">درباره من</Link></li>
            <li><Link to="/services">خدمات</Link></li>
            <li><Link to="/portfolio">نمونه‌کارها</Link></li>
            <li><Link to="/contact">تماس با من</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">راه‌های ارتباطی</h4>
          <ul className="footer__links">
            <li><a href="mailto:hello@saravisual.ir">hello@saravisual.ir</a></li>
            <li><a href="https://instagram.com/saravisual" target="_blank" rel="noreferrer">اینستاگرام: saravisual@</a></li>
            <li><span className="muted">تهران، ایران</span></li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} SaraVisual — تمامی حقوق محفوظ است.</p>
        <p className="muted">طراحی و توسعه برای پروژه دانشگاهی</p>
      </div>
    </footer>
  )
}
