import { ArrowUpRight } from "lucide-react";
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
      className="relative overflow-clip border-t border-rule py-20 md:py-28"
    >
      <span
        aria-hidden="true"
        className="type-art word-art-contact pointer-events-none absolute -right-[14vw] top-6 w-[64vw] rotate-[-5deg] text-ink/[0.06] md:w-[42vw]"
      />

      <div className="shell relative">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 md:gap-x-6">
          <div className="col-span-12 md:col-span-8">
            <Reveal>
              <RevealWords
                id="contact-title"
                as="h2"
                segments={[
                  { text: "Say" },
                  { text: "hello.", italic: true, className: "text-signal" },
                ]}
                className="max-w-[8ch] font-display text-[clamp(2.6rem,7vw,5.8rem)] leading-[0.92] tracking-[-0.04em]"
              />
              <HandUnderline className="mt-1 max-w-[13rem]" />
              <p className="mt-6 max-w-[46ch] text-[1rem] leading-relaxed text-muted">
                {profile.contactNote}
              </p>

              <Magnetic strength={0.1}>
                <a
                  href={`mailto:${social.email}`}
                  data-cursor="Email"
                  className="wobble-link contact-email mt-8 inline-block max-w-full break-words text-ink"
                >
                  {social.email}
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <Reveal delay={0.06}>
              <div className="relative rotate-[1.6deg]">
                <span
                  aria-hidden="true"
                  className="tape -top-3 left-8 h-7 w-24 -rotate-[4deg]"
                />
                <div className="paper-cut torn-a p-5">
                  <p className="font-display text-xl italic text-[color:#A62F1C]">
                    Elsewhere
                  </p>
                  <ul className="mt-3">
                    {social.links
                      .filter((link) => link.label !== "Email")
                      .map((link) => (
                        <li key={link.label} className="border-b border-cream-ink/20">
                          <a
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noreferrer" : undefined}
                            data-cursor="Open"
                            className="group flex min-h-12 items-center justify-between gap-3 py-2.5"
                          >
                            <span className="text-sm font-medium text-cream-ink">
                              {link.label}
                            </span>
                            <span className="flex items-center gap-2 text-[0.7rem] text-cream-ink/70">
                              {link.handle}
                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                strokeWidth={1.5}
                              />
                            </span>
                          </a>
                        </li>
                      ))}
                    {/* TODO(resume): public/resume.pdf is not in the repo yet. */}
                    <li className="border-b border-cream-ink/20">
                      <a
                        href={social.resume.href}
                        download
                        className="group flex min-h-12 items-center justify-between gap-3 py-2.5"
                      >
                        <span className="text-sm font-medium text-cream-ink">
                          Résumé
                        </span>
                        <span className="text-[0.7rem] text-cream-ink/70">
                          PDF ↓
                        </span>
                      </a>
                    </li>
                    {/* TODO(leetcode): username + profile URL not supplied yet. */}
                    {social.leetcode.href ? (
                      <li className="border-b border-cream-ink/20">
                        <a
                          href={social.leetcode.href}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="Open"
                          className="group flex min-h-12 items-center justify-between gap-3 py-2.5"
                        >
                          <span className="text-sm font-medium text-cream-ink">
                            LeetCode
                          </span>
                          <span className="flex items-center gap-2 text-[0.7rem] text-cream-ink/70">
                            {social.leetcode.handle}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              strokeWidth={1.5}
                            />
                          </span>
                        </a>
                      </li>
                    ) : null}
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-cream-ink/70">
                    Best reached by email. I read everything, even the weird ones.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
