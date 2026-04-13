import { useState } from 'react'
import { Card } from '../components/Card'
import './FormScreen.css'

const FIELD_ORDER = ['name', 'email', 'phone', 'password']

/**
 * @param {{ name: string; email: string; phone: string; password: string }} form
 * @returns {Record<string, string>}
 */
function getFieldErrors(form) {
  const newErrors = /** @type {Record<string, string>} */ ({})

  if (!form.name.trim()) {
    newErrors.name = 'Full name is required'
  }

  if (!form.email.trim()) {
    newErrors.email = 'Email is required'
  } else if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
    newErrors.email = 'Please enter a valid email address'
  }

  if (!form.phone.trim()) {
    newErrors.phone = 'Phone number is required'
  }

  if (!form.password) {
    newErrors.password = 'Password is required'
  } else if (form.password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters'
  }

  return newErrors
}

/**
 * @param {{ onBack?: () => void }} props
 */
export function FormScreen({ onBack }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  })

  const [errors, setErrors] = useState(
    /** @type {Record<string, string>} */ ({}),
  )

  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (field, value) => {
    setSubmitSuccess(false)
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitSuccess(false)
    const newErrors = getFieldErrors(form)
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSubmitSuccess(true)
      return
    }

    const firstInvalid = FIELD_ORDER.find((key) => newErrors[key])
    if (firstInvalid) {
      requestAnimationFrame(() => {
        document.getElementById(firstInvalid)?.focus()
      })
    }
  }

  const fields = [
    {
      key: 'name',
      label: 'Full Name',
      placeholder: 'Jane Doe',
      type: 'text',
      autoComplete: 'name',
    },
    {
      key: 'email',
      label: 'Email',
      placeholder: 'you@example.com',
      type: 'email',
      autoComplete: 'email',
    },
    {
      key: 'phone',
      label: 'Phone Number',
      placeholder: '(555) 000-0000',
      type: 'tel',
      autoComplete: 'tel',
    },
    {
      key: 'password',
      label: 'Password',
      placeholder: '••••••••',
      type: 'password',
      autoComplete: 'new-password',
    },
  ]

  return (
    <div className="screen form-screen">
      <Card title="Registration">
        {onBack ? (
          <button type="button" className="link-button" onClick={onBack}>
            ← Back
          </button>
        ) : null}

        <form className="form" onSubmit={handleSubmit} noValidate>
          <p className="form__hint">All fields are required.</p>
          {submitSuccess ? (
            <div
              className="form__success"
              role="status"
              aria-live="polite"
              id="form-success"
            >
              Form submitted successfully. Your details have been validated.
            </div>
          ) : null}

          {fields.map(({ key, label, placeholder, type, autoComplete }) => (
            <div className="field" key={key}>
              <label className="field__label" htmlFor={key}>
                {label}
                <span className="field__required" aria-hidden="true">
                  {' '}
                  *
                </span>
              </label>
              <input
                id={key}
                className={`field__input${errors[key] ? ' field__input--error' : ''}`}
                placeholder={placeholder}
                type={type}
                autoComplete={autoComplete}
                value={form[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={errors[key] ? `${key}-error` : undefined}
              />
              {errors[key] ? (
                <p id={`${key}-error`} className="field__error" role="alert">
                  {errors[key]}
                </p>
              ) : null}
            </div>
          ))}

          <button type="submit" className="submit-button">
            Submit
          </button>
        </form>
      </Card>
    </div>
  )
}
