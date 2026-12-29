"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { Clock, Headset, Users, Utensils, Wind, X } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"

function HoursList() {
  const t = useTranslations("hours")
  const schedules = [
    { icon: Headset, title: t("reception"), hours: t("allDay") },
    { icon: Users, title: t("changeovers"), hours: t("until") },
    { icon: Wind, title: t("hyperbaric"), hours: t("allDay") },
  ]

  return (
    <dl className="divide-y divide-azul-medio/15 text-sm leading-snug text-charcoal sm:text-base">
      {schedules.map(({ icon: Icon, title, hours }) => (
        <div key={title} className="flex items-center justify-between gap-3 py-4">
          <dt className="flex items-center gap-2 font-medium sm:gap-3">
            <Icon size={20} strokeWidth={1.75} className="shrink-0 text-azul-medio" aria-hidden />
            {title}
          </dt>
          <dd className="max-w-[44%] shrink-0 text-balance text-right font-bold text-azul-medio">
            {hours}
          </dd>
        </div>
      ))}
      <div className="pt-4">
        <dt className="flex items-center gap-2 font-medium sm:gap-3">
          <Utensils size={20} strokeWidth={1.75} className="text-azul-medio" aria-hidden />
          {t("foodCourt")}
        </dt>
        <dd className="mt-2">
          <dl className="grid gap-2 sm:pl-8">
            {["weekdays", "saturday"].map(day => (
              <div key={day} className="flex items-baseline justify-between gap-2">
                <dt className="text-charcoal/75">{t(day)}</dt>
                <dd className="text-right font-bold tabular-nums text-azul-medio">
                  {t(day === "weekdays" ? "weekdayHours" : "saturdayHours")}
                </dd>
              </div>
            ))}
          </dl>
        </dd>
      </div>
    </dl>
  )
}

export function OpeningHours() {
  const t = useTranslations("hours")
  return (
    <section
      id="horarios"
      aria-labelledby="horarios-heading"
      className="mb-12 grid scroll-mt-6 overflow-hidden rounded-2xl bg-creme lg:mb-16 lg:grid-cols-[2fr_3fr]
        motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:ease-out
        [@media(hover:hover)]:motion-safe:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-lg"
    >
      <div className="relative h-40 sm:h-56 lg:h-auto">
        <Image
          src="/para-cirurgioes-parceiros/images/background/secundarias/recepção2.jpeg"
          alt={t("photoAlt")}
          fill
          sizes="(min-width: 1280px) 486px, (min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="px-4 py-6 sm:p-8 xl:p-10">
        <h3 id="horarios-heading" className="mb-3 text-xl font-bold leading-tight text-charcoal sm:text-3xl">
          {t("title")}
        </h3>
        <HoursList />
      </div>
    </section>
  )
}

export function HoursDialog({ inFooter = false }: { inFooter?: boolean }) {
  const t = useTranslations("hours")
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={inFooter
          ? "flex items-start gap-3 text-left text-sm text-white/80 transition-colors hover:text-white"
          : "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"}
      >
        <Clock size={18} className={inFooter ? "mt-0.5 shrink-0 text-azul" : undefined} aria-hidden />
        <span>
          {inFooter && (
            <span className="mb-0.5 block text-xs font-extrabold uppercase tracking-kicker text-white/60">
              {t("title")}
            </span>
          )}
          {t("link")}
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] flex items-end justify-center bg-charcoal/60 backdrop-blur-sm sm:items-center sm:p-6
          motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out fade-in-0 fade-out-0 duration-200">
          <Dialog.Content
            aria-describedby={undefined}
            className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-3xl bg-white px-5 pt-6 pb-[calc(2rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-8
              motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out slide-in-from-bottom-full slide-out-to-bottom-full duration-200 sm:slide-in-from-bottom-3 sm:slide-out-to-bottom-3"
          >
            <Dialog.Title className="mb-3 pr-12 text-xl font-bold leading-tight text-charcoal sm:text-2xl">
              {t("title")}
            </Dialog.Title>
            <Dialog.Close
              aria-label={t("close")}
              className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-creme text-azul-medio hover:bg-azul/15 sm:right-5 sm:top-6"
            >
              <X size={21} aria-hidden />
            </Dialog.Close>
            <div className={process.env.NODE_ENV === "development" ? "max-sm:pb-8" : undefined}>
              <HoursList />
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
