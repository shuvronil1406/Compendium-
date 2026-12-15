import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="shell grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-6">
        <div className="col-span-12 md:col-span-3">
          <p className="coord">404 · Page missing</p>
        </div>
        <div className="col-span-12 md:col-span-7">
          <h1 className="display-lg">
            Nothing
            <br />
            <span className="display-italic">filed</span> here.
          </h1>
          <p className="mt-6 max-w-[38ch] text-muted">
            That page isn&apos;t in this notebook. Head back to the work index to
            start from the beginning.
          </p>
          <Link
            href="/#work"
            className="link-line mt-8 inline-flex min-h-11 items-center gap-2 text-ink"
          >
            Back to work
            <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
