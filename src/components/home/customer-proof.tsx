import Image from "next/image";
import { Container } from "@/components/ui/container";
import { DriftLink } from "@/components/ui/links";
import { clients } from "@/content/home";
import { externalLinks } from "@/content/site";

export function CustomerProof() {
  return (
    <section
      aria-label="Customers"
      className="relative overflow-hidden border-y border-divider bg-surface"
    >
      <Container className="grid items-center gap-xl py-xl lg:grid-cols-[auto_1fr] lg:gap-3xl lg:py-2xl">
        <ul className="flex flex-wrap gap-x-xl gap-y-md">
          {clients.map(({ name, sector, logo }) => (
            <li key={name} className="flex items-center gap-sm">
              <Image
                src={logo}
                alt=""
                width={44}
                height={44}
                className="rounded-control border border-divider"
              />
              <div>
                <p className="text-label-lg">{name}</p>
                <p className="text-label-md font-normal text-metadata">{sector}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-sm lg:border-l lg:border-divider lg:pl-3xl">
          <p className="text-body-md text-pretty text-body">
            <span className="text-headline-md text-headlines tabular-nums">
              4,509
            </span>{" "}
            calls answered for AN Farms in 45 days, with{" "}
            <strong className="font-medium text-headlines">
              420 orders booked and 102 later cancelled
            </strong>
            .
          </p>
          <div className="flex flex-wrap items-center gap-x-md gap-y-xs">
            <DriftLink
              href={externalLinks.anFarms}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read case study
            </DriftLink>
            <span className="font-mono text-mono-sm text-metadata">
              As reported by RANA AI
            </span>
          </div>
        </div>
      </Container>
      <div
        aria-hidden="true"
        className="loop-trace absolute bottom-0 left-0 h-px w-1/4 bg-waveform-rana"
      />
    </section>
  );
}
