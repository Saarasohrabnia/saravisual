import { useState } from 'react'

const initial = { name: '', phone: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | success

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'لطفاً نام خود را وارد کنید.'
    if (!form.phone.trim()) next.phone = 'لطفاً شماره تماس را وارد کنید.'
    else if (!/^0?9\d{9}$/.test(form.phone.trim().replace(/[\s-]/g, ''))) {
      next.phone = 'شماره تماس معتبر نیست. (مثال: 09123456789)'
    }
    if (!form.message.trim()) next.message = 'لطفاً پیام خود را بنویسید.'
    else if (form.message.trim().length < 10) next.message = 'پیام خیلی کوتاه است. لطفاً کمی بیشتر توضیح دهید.'
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    if (Object.keys(next).length > 0) {
      setErrors(next)
      return
    }

    // Build a mailto link so the form has real, working behavior without a backend.
    const subject = encodeURIComponent(`درخواست همکاری از طرف ${form.name}`)
    const body = encodeURIComponent(
      `نام: ${form.name}\nشماره تماس: ${form.phone}\n\nپیام:\n${form.message}`
    )
    const mailto = `mailto:hello@saravisual.ir?subject=${subject}&body=${body}`

    setStatus('success')
    // Open the user's email client with the prepared message.
    window.location.href = mailto
  }

  const reset = () => {
    setForm(initial)
    setErrors({})
    setStatus('idle')
  }

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">تماس با من</span>
          <h1 className="page-hero__title">بیایید درباره ایده شما صحبت کنیم</h1>
          <p className="page-hero__text">
            برای همکاری، سوال یا مشاوره، فرم زیر را پر کنید. خوشحال می‌شوم پیام شما را بشنوم.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <span className="eyebrow">راه‌های ارتباطی</span>
            <h2 className="section-title section-title--right">در دسترس شما هستم</h2>
            <p className="section-text section-text--right">
              اگر پروژه‌ای در ذهن دارید یا می‌خواهید درباره نیازهای محتوایی برندتان صحبت کنیم،
              از طریق فرم یا راه‌های زیر با من در ارتباط باشید.
            </p>

            <div className="contact-cards">
              <a className="contact-card" href="mailto:hello@saravisual.ir">
                <span className="contact-card__icon">✉</span>
                <div>
                  <span className="contact-card__label">ایمیل</span>
                  <strong className="contact-card__value">hello@saravisual.ir</strong>
                </div>
              </a>
              <a className="contact-card" href="https://instagram.com/saravisual" target="_blank" rel="noreferrer">
                <span className="contact-card__icon">◈</span>
                <div>
                  <span className="contact-card__label">اینستاگرام</span>
                  <strong className="contact-card__value">saravisual@</strong>
                </div>
              </a>
              <div className="contact-card">
                <span className="contact-card__icon">⌖</span>
                <div>
                  <span className="contact-card__label">موقعیت</span>
                  <strong className="contact-card__value">تهران، ایران</strong>
                </div>
              </div>
            </div>

            <div className="contact-note">
              <p><strong>زمان پاسخ‌گویی:</strong> معمولاً در کمتر از ۲۴ ساعت پاسخ می‌دهم.</p>
            </div>
          </div>

          <div className="contact-form-wrap">
            {status === 'success' ? (
              <div className="form-success" role="status" aria-live="polite">
                <div className="form-success__icon">✓</div>
                <h3 className="form-success__title">پیام شما آماده ارسال شد</h3>
                <p className="form-success__text">
                  برنامه ایمیل شما باز شد تا پیام را ارسال کنید. اگر باز نشد، می‌توانید مستقیماً به
                  <a href="mailto:hello@saravisual.ir" className="inline-link"> hello@saravisual.ir </a>
                  ایمیل بزنید.
                </p>
                <div className="form-success__summary">
                  <p><span>نام:</span> {form.name}</p>
                  <p><span>شماره تماس:</span> {form.phone}</p>
                </div>
                <button type="button" className="btn btn--ghost" onClick={reset}>ارسال پیام جدید</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">نام و نام خانوادگی <span className="req">*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    placeholder="مثلاً: سارا محمدی"
                    value={form.name}
                    onChange={onChange}
                    autoComplete="name"
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">شماره تماس <span className="req">*</span></label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'has-error' : ''}`}
                    placeholder="مثلاً: 09123456789"
                    value={form.phone}
                    onChange={onChange}
                    autoComplete="tel"
                    inputMode="tel"
                    dir="ltr"
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">پیام شما <span className="req">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    className={`form-input form-textarea ${errors.message ? 'has-error' : ''}`}
                    placeholder="درباره پروژه یا نیاز خود بنویسید..."
                    value={form.message}
                    onChange={onChange}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn--primary btn--full">ارسال پیام</button>
                <p className="form-hint">با ارسال این فرم، برنامه ایمیل شما برای ارسال پیام باز می‌شود.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
