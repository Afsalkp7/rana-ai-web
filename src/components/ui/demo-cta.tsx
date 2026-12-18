import { externalLinks } from "@/content/site";
import { ButtonLink } from "./links";

/** Closing "Book a demo" row, shared by both pages. */
export function DemoCta({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-md md:flex-row md:items-center md:justify-between md:gap-xl">
      <div className="flex max-w-[36rem] flex-col gap-md lg:gap-sm">
        <h2 className="text-headline-lg-mobile lg:text-headline-lg">{title}</h2>
        <p className="text-body-md text-body">{body}</p>
      </div>
      <ButtonLink href={externalLinks.bookDemo} className="shrink-0">
        Book a demo
      </ButtonLink>
    </div>
  );
}
