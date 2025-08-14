'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Page() {
  const CTA_LABEL = 'Book Your Tour Before This Offer Ends'
  const benefits = [
    {
      title: 'All Closing Costs Paid (up to 4%)',
      desc: 'Move in without the shock.',
      img: 'CLOSING',
    },
    { title: 'Deeded Land Ownership', desc: 'Never pay lot rent again.', img: 'LAND' },
    {
      title: 'Tiny Homes & Park Models',
      desc: 'Low-maintenance living for retirees, second-home seekers, and more.',
      img: 'TINY',
    },
    {
      title: 'Exceptional Amenities',
      desc: 'Walking trails, fiber internet, underground utilities, and gated entry.',
      img: 'AMENITIES',
    },
    {
      title: 'Tranquil Mountain Setting',
      desc: 'Surrounded by Murphy’s scenic peaks.',
      img: 'MOUNTAINS',
    },
  ]
  const steps = [
    { title: 'Pick Your Perfect Model', desc: 'Choose the layout you love.' },
    { title: 'Pre-Qualify Fast', desc: 'Quick financing check.' },
    { title: 'We Deliver & Set Up', desc: 'Home arrives ready.' },
    { title: 'Move In & Relax', desc: 'Keys, warranty, and support included.' },
  ]
  const faqs = [
    {
      q: 'Hidden fees or lot rent?',
      a: 'No. You own both the home and land—no lot rent, no surprises.',
    },
    {
      q: 'What kinds of homes?',
      a: 'Tiny homes and park models with modern finishes and energy efficiency.',
    },
    {
      q: 'Is it gated?',
      a: 'Yes—Eagle Park offers gated access, walking trails, and a tight-knit community feel.',
    },
  ]

  return (
    <div className="bg-white text-[#111]">
      {/* 0) Header */}
      <header className="mx-auto flex max-w-screen-xl items-center justify-between py-6">
        <div className="flex h-9 w-40 items-center justify-center rounded-xl border-2 border-gray-300 grayscale hover:grayscale-0">
          LOGO_MAIN.svg 160×36
        </div>
        <a
          href="#FORM_HERO"
          className="rounded-md bg-[#0F6CBD] px-4 py-2 text-sm font-medium text-white"
        >
          {CTA_LABEL}
        </a>
      </header>

      <main>
        {/* 1) Hero (split) */}
        <section className="mx-auto grid max-w-screen-xl items-center gap-12 py-24 md:grid-cols-2">
          <div>
            <h1 className="text-5xl font-bold">
              Own Your Home in Murphy—100% Closing Costs Covered!
            </h1>
            <p className="mt-[60px] max-w-xl text-lg text-gray-700">
              Deeded land in a gated, mountain-view community with walking trails, fiber internet,
              and modern living—without surprise fees.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['All Closing Costs Paid', 'Own the Land & Home', 'Gated Mountain Community'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded-full bg-[#0F6CBD]/10 px-4 py-1 text-sm text-[#0F6CBD]"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#FORM_HERO"
                className="rounded-md bg-[#0F6CBD] px-6 py-3 text-sm font-medium text-white"
              >
                {CTA_LABEL}
              </a>
              <Link href="#available" className="text-sm font-medium text-[#0F6CBD]">
                See Available Homes
              </Link>
            </div>
          </div>
          <div>
            <div className="relative aspect-video overflow-hidden rounded-xl shadow-lg">
              <div className="flex h-full w-full items-center justify-center border-2 border-gray-300">
                VIDEO_HERO 16:9 — 960×540
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/50 text-3xl text-white">
                  ►
                </div>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Tour Eagle Park—Your Mountain-View Home Awaits
            </p>
            <p className="sr-only">[ALT_VIDEO]</p>
          </div>
        </section>

        {/* Survey */}
        <section id="FORM_HERO" className="mx-auto max-w-screen-md py-32">
          <HeroSurvey ctaLabel={CTA_LABEL} />
        </section>

        {/* Social proof */}
        <section className="mx-auto max-w-screen-xl py-24">
          <h2 className="mb-12 text-center text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
            What Homeowners Are Saying
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                result: 'Closed in just 3 weeks.',
                quote: 'Eagle Park made homeownership simple and stress-free.',
                name: 'Sarah & Mike, Atlanta, GA – Tiny Home',
              },
              {
                result: 'Saved thousands in closing fees.',
                quote: 'The transparent pricing was a breath of fresh air.',
                name: 'John D., Charlotte, NC – Park Model',
              },
            ].map((story, i) => (
              <div
                key={i}
                className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-gray-300">
                  BUYER_PHOTO 1:1 — 240×240
                </div>
                <p>{story.result}</p>
                <blockquote className="italic">{story.quote}</blockquote>
                <p className="text-sm text-gray-600">{story.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Problem & pain amplification */}
        <section className="bg-[#F9FAFB]">
          <div className="mx-auto grid max-w-screen-xl items-center gap-12 py-24 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
                Tired of paying rent and surprise fees?
              </h2>
              <p className="mt-4">
                We know the frustration—rent going up, hidden costs at closing, and feeling like
                you’ll never truly own your place.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Landlord hikes rent every year.',
                  'Closing day sticker shock from hidden costs.',
                  'No peace, no privacy in crowded communities.',
                ].map((pain) => (
                  <li key={pain} className="flex items-start gap-2">
                    <span className="text-red-500">✕</span>
                    <span>{pain}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 underline decoration-[#D4AF37] decoration-2 underline-offset-8">
                At Eagle Park, you own both the home and the land—no lot rent, no hidden fees, just
                modern living in a tranquil, gated setting.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="flex aspect-[4/3] w-full max-w-md items-center justify-center rounded-xl border-2 border-gray-300">
                IMAGE_COUPLE_PAPERWORK 4:3 — 800×600
              </div>
            </div>
          </div>
        </section>

        {/* Solution (offer) */}
        <section className="mx-auto max-w-screen-xl py-24">
          <h2 className="text-center text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
            Everything You Need to Live Your Best Mountain Life
          </h2>
          <div className="mt-12 space-y-16">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                className={`flex flex-col items-center gap-8 md:flex-row ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F6CBD]/10 text-[#0F6CBD]">
                      ICON
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{b.title}</h3>
                      <p className="mt-2 text-gray-700">{b.desc}</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border-2 border-gray-300">
                    {`PHOTO_${b.img} 4:3 — 1000×750`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Proof & transformation: available homes */}
        <section id="available" className="mx-auto max-w-screen-xl py-24">
          <h2 className="mb-12 text-center text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
            See What's Available Now
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="flex h-full w-full items-center justify-center border-b border-gray-200 transition-transform duration-300 group-hover:scale-105">
                    {`PHOTO_HOME_${i} 4:3 — 800×600`}
                  </div>
                </div>
                <div className="space-y-2 p-4">
                  <p>[Model name] — beds/baths sq-ft</p>
                  <p>[Total price + est monthly]</p>
                  <p className="text-sm text-gray-600">[Qualifier line]</p>
                  <p>[1 key feature]</p>
                  <div className="flex gap-2 pt-2">
                    <button className="w-1/2 rounded-md border border-[#0F6CBD] px-3 py-2 text-sm text-[#0F6CBD]">
                      Details
                    </button>
                    <button className="w-1/2 rounded-md bg-[#0F6CBD] px-3 py-2 text-sm text-white">
                      Schedule Tour
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Proof & transformation: gallery */}
        <section className="mx-auto max-w-screen-xl py-24">
          <h2 className="mb-12 text-center text-3xl font-light">Picture Yourself Here</h2>
          <p className="mb-12 text-center">
            Morning: Stroll the trails with mountain air in your lungs.
            <br />
            Afternoon: Sip coffee on your porch in a quiet, gated neighborhood.
            <br />
            Evening: Curl up inside—fiber internet and no extra fees included.
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {['EXTERIOR', 'KITCHEN', 'LIVING', 'PRIMARY_BED', 'BATH'].map((name) => (
              <div key={name} className="overflow-hidden rounded-xl">
                <div className="flex aspect-[4/3] items-center justify-center border-2 border-gray-300 transition-transform duration-300 hover:scale-105">
                  {`PHOTO_${name} 4:3 — 1200×900`}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-gray-600">
            Photos may show upgrades; availability varies.
          </p>
        </section>

        {/* Offer stack */}
        <section className="mx-auto max-w-screen-xl py-24">
          <h2 className="text-center text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
            Every Home Comes With…
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              'Home warranty',
              'Delivery to Murphy area',
              'Setup/leveling',
              'Steps',
              'Skirting',
              'Utility hookups',
              'Final walkthrough',
              'After-sale support',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#0F6CBD]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-600">
            Permits and site work not included; call for a custom quote.
          </p>
        </section>

        {/* Risk reversal: simple process */}
        <section className="mx-auto max-w-screen-xl py-24">
          <h2 className="text-center text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
            Our 4-Step Process
          </h2>
          <ol className="mt-12 flex flex-col items-center gap-8 md:flex-row md:justify-between">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="relative flex flex-1 flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
                  ICON_24×24
                </div>
                <p className="mt-4 font-medium">{step.title}</p>
                <p className="mt-2 text-sm text-gray-600">{step.desc}</p>
                {i < steps.length - 1 && (
                  <span className="absolute top-8 left-[calc(50%+32px)] hidden h-px w-full bg-gray-300 md:block" />
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Risk reversal: financing */}
        <section className="mx-auto max-w-screen-xl py-24">
          <h2 className="text-center text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
            Financing Options That Fit You
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              {[
                'Low down payment options',
                'Competitive rates',
                'Flexible terms for retirees',
                'Special programs for second homes',
              ].map((item) => (
                <p key={item} className="flex items-start gap-2">
                  <span className="text-[#0F6CBD]">✓</span>
                  <span>{item}</span>
                </p>
              ))}
              <p className="text-sm text-gray-600">Note: rates &amp; terms vary.</p>
              <button className="rounded-md bg-[#0F6CBD] px-4 py-2 text-sm font-medium text-white">
                Explore Financing Options
              </button>
            </div>
            <div className="flex items-center justify-center">
              <div className="flex aspect-[3/2] w-full max-w-md items-center justify-center rounded-xl border-2 border-gray-300">
                PHOTO_FINANCE 3:2 — 900×600
              </div>
            </div>
          </div>
        </section>

        {/* FAQ / Objection handling */}
        <section className="mx-auto max-w-screen-xl py-24">
          <h2 className="mb-12 text-center text-3xl font-bold underline decoration-[#0F6CBD] decoration-2 underline-offset-8">
            Your Questions Answered
          </h2>
          <FAQ faqs={faqs} />
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-b from-white to-gray-100 py-24 text-center">
          <h2 className="text-3xl font-bold">Own your happy place—without the closing costs.</h2>
          <p className="mt-4 italic">
            Schedule a tour now—Eagle Park will pay your closing costs while you plant roots in the
            mountains.
          </p>
          <div className="mx-auto mt-8 flex aspect-video max-w-3xl items-center justify-center rounded-xl border-2 border-gray-300">
            IMAGE_CALENDAR_WIDE 16:9 — 1200×675
          </div>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button className="rounded-md bg-[#0F6CBD] px-6 py-3 font-medium text-white">
              Reserve My Tour Now
            </button>
            <Link href="#available" className="text-[#0F6CBD]">
              See Available Homes
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-600">Limited-time offer—homes are moving fast.</p>
        </section>
      </main>

      {/* 12) Footer */}
      <footer className="mx-auto max-w-screen-xl border-t-2 border-gray-300 py-6 text-sm">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <nav className="flex flex-wrap justify-center gap-4">
            <Link href="/">Privacy</Link>
            <Link href="/">Terms</Link>
            <Link href="/">Financing disclosures</Link>
            <Link href="/">Contact</Link>
            <Link href="/">Location/Hours</Link>
          </nav>
          <p className="text-center text-gray-600">[pricing/photos disclaimers]</p>
        </div>
        <div className="mt-4 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex h-8 w-36 items-center justify-center rounded-lg border-2 border-gray-300 grayscale hover:grayscale-0">
            LOGO_MONO.svg 140×32
          </div>
          <p>© YEAR COMPANY</p>
        </div>
      </footer>
    </div>
  )
}

function HeroSurvey({ ctaLabel }: { ctaLabel: string }) {
  const questions = [
    { text: 'How many bedrooms?', options: ['2', '3', '4+'] },
    { text: '[NEXT_QUESTION]', options: ['[Option 1]', '[Option 2]', '[Option 3]'] },
  ]
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const handleSelect = () => {
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setDone(true)
    }
  }

  if (done) {
    return (
      <div className="space-y-4 rounded-xl border p-6 text-center">
        <p>[Survey completion line]</p>
        <button className="w-full rounded-md bg-[#0F6CBD] px-4 py-2 font-medium text-white">
          {ctaLabel}
        </button>
        <p className="text-center text-sm text-gray-600">[time to complete + privacy note]</p>
      </div>
    )
  }

  const current = questions[step]

  return (
    <div className="rounded-xl border p-6 text-center">
      <p className="mb-4 font-medium">{current.text}</p>
      <div className="grid gap-2">
        {current.options.map((opt) => (
          <button
            key={opt}
            type="button"
            className="rounded-md border px-4 py-2 text-[#0F6CBD]"
            onClick={handleSelect}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

function FAQ({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <dl className="space-y-4">
      {faqs.map((faq, i) => (
        <div key={faq.q} className="border-b border-gray-200 pb-4">
          <dt>
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex w-full items-center justify-between text-left font-semibold"
            >
              {faq.q}
              <span>{openIndex === i ? '−' : '+'}</span>
            </button>
          </dt>
          {openIndex === i && <dd className="mt-2 text-gray-600">{faq.a}</dd>}
        </div>
      ))}
    </dl>
  )
}
