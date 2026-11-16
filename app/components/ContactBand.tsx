import Link from "next/link"
import { ChevronRight, Clock, Mail, Phone, Video } from "lucide-react"
import { SITE_CONTACT, SITE_HOURS } from "@/lib/site"

const CONTACT_OPTIONS = [
  {
    href: "/contact?type=call",
    icon: Phone,
    title: "Schedule a call",
    text: "Talk to our team about your needs",
  },
  {
    href: "/contact?type=video",
    icon: Video,
    title: "Video consultation",
    text: "See our products via video call",
  },
  {
    href: "/contact?type=email",
    icon: Mail,
    title: "Send a message",
    text: "Send us your questions anytime",
  },
]

interface ContactBandProps {
  title?: string
  description?: string
}

export default function ContactBand({
  title = "Ready to get started?",
  description = "Choose how you'd like to connect with us. We're here to help you find the right equipment for your needs.",
}: ContactBandProps) {
  return (
    <section aria-labelledby="contact-band-title" className="py-16 md:py-24">
      <div className="shell">
        <div className="grid items-center gap-10 rounded-[2rem] bg-navy-900 px-6 py-10 text-white sm:px-10 md:py-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-14">
          <div>
            <h2 id="contact-band-title" className="text-3xl font-semibold text-white md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">{description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={SITE_CONTACT.phoneHref} className="btn btn-on-dark btn-lg">
                <Phone aria-hidden className="h-5 w-5" />
                Call {SITE_CONTACT.phoneDisplay}
              </a>
              <a href={SITE_CONTACT.emailHref} className="btn btn-outline-on-dark btn-lg">
                <Mail aria-hidden className="h-5 w-5" />
                Email us
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-white/75">
              <Clock aria-hidden className="h-4 w-4 text-sky-accent" />
              {SITE_HOURS.weekdays} · {SITE_HOURS.emergency}
            </p>
          </div>

          <ul className="grid gap-3">
            {CONTACT_OPTIONS.map(({ href, icon: Icon, title: optionTitle, text }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10 transition-colors hover:bg-white/[0.12] sm:p-5"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-accent">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display font-semibold text-white">{optionTitle}</span>
                    <span className="block text-[0.95rem] text-white/75">{text}</span>
                  </span>
                  <ChevronRight
                    aria-hidden
                    className="h-5 w-5 text-white/60 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
