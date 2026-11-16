"use client"

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react"
import { AlertCircle, CheckCircle2, FileText, Loader2, Mail, Phone, Send, Video } from "lucide-react"
import { SITE_CONTACT } from "@/lib/site"

interface ContactFormProps {
  initialType?: string
  initialProduct?: string
}

type RequiredField = "name" | "email" | "message"
type FieldErrors = Partial<Record<RequiredField, string>>

// Same pattern the API uses.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const REQUIRED_FIELDS: RequiredField[] = ["name", "email", "message"]

const CONTACT_METHODS = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "either", label: "Either" },
]

function emptyForm(product: string) {
  return { name: "", email: "", phone: "", contactMethod: "email", message: "", product }
}

type FormValues = ReturnType<typeof emptyForm>

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}
  if (!values.name.trim()) errors.name = "Please enter your name."
  if (!values.email.trim()) errors.email = "Please enter your email address."
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = "Please enter a valid email address, like name@example.com."
  if (!values.message.trim()) errors.message = "Please tell us a little about what you need."
  return errors
}

function formTitle(type: string | undefined, product: string | undefined) {
  if (product) {
    switch (type) {
      case "call":
        return `Schedule a Call About ${product}`
      case "video":
        return `Video Consultation for ${product}`
      case "email":
        return `Email About ${product}`
      case "quote":
        return `Request a Quote for ${product}`
      default:
        return `Contact Us About ${product}`
    }
  }
  switch (type) {
    case "call":
      return "Schedule a Phone Call"
    case "video":
      return "Schedule a Video Consultation"
    case "email":
      return "Send Us an Email"
    case "quote":
      return "Request a Quote"
    default:
      return "Send Us a Message"
  }
}

function FormIcon({ type }: { type?: string }) {
  const Icon = type === "call" ? Phone : type === "video" ? Video : type === "email" ? Mail : type === "quote" ? FileText : Send
  return <Icon aria-hidden className="h-5 w-5" />
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-red-700">
      <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
      {message}
    </p>
  )
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block font-display text-[0.95rem] font-semibold text-navy-900">
      {children}
      {required ? (
        <span aria-hidden className="ml-0.5 text-red-700">
          *
        </span>
      ) : (
        <span className="ml-1.5 font-sans text-sm font-normal text-ink-muted">(optional)</span>
      )}
    </label>
  )
}

export default function ContactForm({ initialType, initialProduct }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(() => emptyForm(initialProduct || ""))
  const [errors, setErrors] = useState<FieldErrors>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const successRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (status === "success") successRef.current?.focus()
  }, [status])

  const inquiryType = initialType || "general"

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [event.target.name]: event.target.value }
    setValues(next)
    // After the first submit attempt, update errors as the visitor fixes them.
    if (attempted) setErrors(validate(next))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setAttempted(true)

    const firstInvalid = REQUIRED_FIELDS.find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setStatus("submitting")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          inquiryType,
          currentUrl: window.location.href,
        }),
      })
      const data = await response.json()

      if (response.ok && data.success) {
        setStatus("success")
        setValues(emptyForm(initialProduct || ""))
        setAttempted(false)

        // Track successful form submission with Google Analytics and the Google Ads conversion.
        const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void }
        if (gtag) {
          gtag("event", "form_submit", {
            event_category: "Contact",
            event_label: inquiryType,
            value: 1,
          })
          gtag("event", "ads_conversion_Request_quote_1", {})
        }
      } else {
        setStatus("error")
        console.error("Form submission failed:", data.message || data.error)
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="surface px-6 py-10 text-center sm:px-10">
        <CheckCircle2 aria-hidden className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 ref={successRef} tabIndex={-1} className="mt-4 text-2xl font-semibold focus:outline-none md:text-3xl">
          Message sent — thank you!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink-muted">
          Thank you for contacting OCHospitalBeds! We&apos;ve received your message and will respond within 24 hours.
          For urgent needs, please call us at{" "}
          <a href={SITE_CONTACT.phoneHref} className="text-link whitespace-nowrap">
            {SITE_CONTACT.phoneDisplay}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary mt-8">
          Send another message
        </button>
      </div>
    )
  }

  const describedBy = (field: RequiredField) => (errors[field] ? `${field}-error` : undefined)

  return (
    <div className="surface p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="icon-chip">
          <FormIcon type={initialType} />
        </span>
        <div>
          <h2 className="text-2xl font-semibold md:text-[1.75rem]">{formTitle(initialType, initialProduct)}</h2>
          <p className="mt-1 text-ink-muted">
            Fill out the form below and we&apos;ll get back to you as soon as possible.
          </p>
        </div>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="flex items-center gap-2 font-display font-semibold text-red-800">
            <AlertCircle aria-hidden className="h-5 w-5" />
            Unable to send your message
          </p>
          <p className="mt-2 text-red-800">
            We&apos;re experiencing technical difficulties with our contact form. Please try one of these
            alternatives:
          </p>
          <ul className="mt-3 space-y-1 text-red-800">
            <li>
              <strong>Call us directly:</strong>{" "}
              <a href={SITE_CONTACT.phoneHref} className="underline">
                {SITE_CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <strong>Email us:</strong>{" "}
              <a href={SITE_CONTACT.emailHref} className="break-all underline">
                {SITE_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      )}

      <p className="mt-6 text-sm text-ink-muted">
        Fields marked with <span className="font-semibold text-red-700">*</span> are required.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <Label htmlFor="name" required>
              Full name
            </Label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={handleChange}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy("name")}
              className="field-input"
            />
            <FieldError id="name-error" message={errors.name} />
          </div>

          <div>
            <Label htmlFor="email" required>
              Email address
            </Label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              value={values.email}
              onChange={handleChange}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy("email")}
              className="field-input"
            />
            <FieldError id="email-error" message={errors.email} />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <Label htmlFor="phone">Phone number</Label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onChange={handleChange}
              className="field-input"
            />
          </div>

          <fieldset>
            <legend className="mb-2 block font-display text-[0.95rem] font-semibold text-navy-900">
              Preferred contact method
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {CONTACT_METHODS.map((method) => (
                <label
                  key={method.value}
                  className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-sand-300 bg-white px-2 text-center font-semibold text-navy-900 transition-colors hover:border-navy-700 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-800 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-500"
                >
                  <input
                    type="radio"
                    name="contactMethod"
                    value={method.value}
                    checked={values.contactMethod === method.value}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  {method.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {initialProduct && (
          <div>
            <Label htmlFor="product">Product interest</Label>
            <input
              id="product"
              name="product"
              type="text"
              value={values.product}
              onChange={handleChange}
              className="field-input"
            />
          </div>
        )}

        <div>
          <Label htmlFor="message" required>
            Message
          </Label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={handleChange}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message") ?? "message-hint"}
            placeholder="Tell us about your needs or ask any questions…"
            className="field-input min-h-36 resize-y"
          />
          {errors.message ? (
            <FieldError id="message-error" message={errors.message} />
          ) : (
            <p id="message-hint" className="mt-2 text-sm text-ink-muted">
              For example: the equipment you need, the delivery city, and when you need it.
            </p>
          )}
        </div>

        <button type="submit" disabled={status === "submitting"} className="btn btn-primary btn-lg w-full">
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden className="h-5 w-5 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send aria-hidden className="h-5 w-5" />
              Send message
            </>
          )}
        </button>
        <p className="text-center text-ink-muted">
          Prefer to talk?{" "}
          <a href={SITE_CONTACT.phoneHref} className="text-link whitespace-nowrap">
            Call {SITE_CONTACT.phoneDisplay}
          </a>
        </p>
      </form>
    </div>
  )
}
