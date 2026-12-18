import Image from "next/image";
import { Container } from "@/components/ui/container";
import { DriftLink } from "@/components/ui/links";
import { anFarmsResult, customers } from "@/content/customers";
import { externalLinks } from "@/content/site";
import { RulerLine } from "./ruler-line";

export function CustomerProof() {
  return (
    <section id="customers" aria-labelledby="customers-heading">
      <Container>
        <div className="grid gap-xl border-y border-divider py-2xl lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-2xl lg:py-4xl">
          <div className="lg:col-span-5">
            <p className="font-mono text-mono-sm uppercase tracking-wider text-metadata">
              Customers
            </p>
            <h2
              id="customers-heading"
              className="mt-xs text-headline-lg-mobile text-balance lg:mt-sm lg:text-headline-lg"
            >
              Businesses already handing their calls to RANA.
            </h2>
          </div>

          <CustomerResult />

          <ul className="self-end border-t border-divider lg:col-span-5">
            {customers.map(({ name, industry, logo }) => (
              <li
                key={name}
                className="flex items-center gap-md border-b border-divider py-md"
              >
                {logo && (
                  <Image
                    src={logo}
                    alt=""
                    width={48}
                    height={48}
                    className="rounded-sm"
                  />
                )}
                <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-md gap-y-xs">
                  <span className="text-body-md font-medium">{name}</span>
                  <span className="font-mono text-mono-sm uppercase text-metadata">
                    {industry}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function CustomerResult() {
  const { days, calls, orders } = anFarmsResult;

  return (
    <article className="flex min-w-0 flex-col gap-xl rounded-md border border-divider bg-surface p-lg sm:p-xl lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
      <h3 className="font-mono text-mono-sm uppercase text-metadata">
        Customer result · AN Farms · {days} days
      </h3>

      <p className="flex flex-wrap items-baseline gap-x-md">
        <span className="text-[72px] leading-[76px] font-semibold tracking-[-2px] tabular-nums">
          {calls.value}
        </span>{" "}
        <span className="text-body-lg text-body">{calls.label}</span>
      </p>

      <DayRuler days={days} />

      <dl className="grid divide-divider border-y border-divider max-[359px]:divide-y min-[360px]:grid-cols-2 min-[360px]:divide-x">
        {orders.map(({ value, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse py-md min-[360px]:not-first:pl-lg"
          >
            <dt className="text-body-md text-body">{label}</dt>
            <dd className="text-headline-lg tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-x-md gap-y-sm">
        <span className="font-mono text-mono-sm text-metadata">
          Source: RANA AI case study
        </span>
        <DriftLink
          href={externalLinks.anFarms}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read case study
        </DriftLink>
      </div>
    </article>
  );
}

/** The length of the period only; it carries no day-by-day data. */
function DayRuler({ days }: { days: number }) {
  const ticks = [1];
  for (let day = 5; day <= days; day += 5) ticks.push(day);

  return (
    <div>
      <div aria-hidden="true" className="relative h-3 border-b border-divider">
        {ticks.map((day) => (
          <span
            key={day}
            className="absolute bottom-0 h-2 w-px -translate-x-1/2 bg-waveform-caller"
            style={{ left: `${((day - 1) / (days - 1)) * 100}%` }}
          />
        ))}
        <RulerLine className="absolute inset-x-0 -bottom-px h-0.5 bg-waveform-rana" />
      </div>
      <div className="mt-sm flex justify-between font-mono text-mono-sm text-metadata">
        <span>DAY 1</span>
        <span>DAY {days}</span>
      </div>
    </div>
  );
}
