import { ArrowUpRight, FileText } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal, RevealWords } from "@/components/motion/Reveal";
import { HandUnderline } from "@/components/ui/HandMark";
import { profile } from "@/data/profile";
import { social } from "@/data/social";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-pad border-t border-rule"
    >
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 md:gap-x-6">
          <div className="col-span-12 md:col-span-7">
            <Reveal>
              <p className="section-kicker">Contact</p>
              <RevealWords
                id="contact-title"
                segments={[
                  { text: "Say" },
                  { text: "hello.", italic: true, className: "text-moss" },
                ]}
                className="display-lg mt-4 max-w-[9ch]"
              />
              <HandUnderline className="mt-1 max-w-[11rem]" />
              <p className="mt-6 max-w-[44ch] text-[1.02rem] leading-relaxed text-muted">
                {profile.contactNote}
              </p>

              <Magnetic strength={0.14}>
                <a
                  href={`mailto:${social.email}`}
                  data-cursor="Open"
                  className="contact-email mt-8 inline-block max-w-full text-ink transition-colors"
                >
                  {social.email}
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <Reveal delay={0.06}>
              <p className="border-b border-rule pb-3 text-sm font-medium text-ink">
                Links
              </p>
              <ul className="mt-1">
                {social.links.map((link) => (
                  <li key={link.label} className="border-b border-rule">
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      data-cursor="Open"
                      className="group flex min-h-14 items-center justify-between gap-4 py-3"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-muted">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block break-words text-sm text-ink">
                          {link.handle}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-moss"
                        strokeWidth={1.5}
                      />
                    </a>
                  </li>
                ))}
                <li className="border-b border-rule">
                  <a
                    href={social.resume.href}
                    download
                    className="group flex min-h-14 items-center justify-between gap-4 py-3"
                  >
                    <span>
                      <span className="block text-xs font-medium text-muted">
                        {social.resume.label}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-sm text-ink">
                        <FileText
                          aria-hidden="true"
                          className="size-3.5 text-muted"
                          strokeWidth={1.5}
                        />
                        Download {social.resume.handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-moss"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              </ul>

              <p className="mt-5 text-sm text-muted">Best reached by email.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
