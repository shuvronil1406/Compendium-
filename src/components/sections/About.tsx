import Image from "next/image";
import { ParallaxImage, Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-pad border-t border-rule"
    >
      <div className="shell">
        <SectionHeading
          kicker="About"
          meta="India · Year 3"
          id="about-title"
          segments={[
            { text: "How I" },
            { text: "build.", italic: true, className: "text-moss" },
          ]}
          note="Third-year B.Tech CSE (AI) student in India. Full-stack first, with ML and evaluation harnesses wired underneath."
        />

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-20 md:gap-x-6">
          <div className="col-span-12 sm:col-span-7 md:col-span-4">
            <Reveal>
              <figure className="max-w-[22rem]">
                <ParallaxImage className="portrait-frame aspect-[4/5] w-full border border-rule">
                  <Image
                    src="/portrait.jpg"
                    alt="Shuvronil Ganguly, photographed at a table."
                    width={960}
                    height={1280}
                    sizes="(max-width: 640px) 90vw, (max-width: 768px) 55vw, 30vw"
                    className="portrait-image h-[106%] w-full -translate-y-[3%] object-cover object-[50%_24%]"
                  />
                </ParallaxImage>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-muted">{profile.fullName}</span>
                  <span className="coord">India</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <Reveal>
              <div className="max-w-[58ch]">
                {profile.bio.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? "text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.42] tracking-[-0.015em] text-ink"
                        : "prose-editorial mt-5"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-12 md:mt-16">
              <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
                <h3 className="text-sm font-medium text-ink">Tools I use</h3>
                <p className="coord">Stack</p>
              </div>

              <dl>
                {profile.skills.map((group) => (
                  <div
                    key={group.label}
                    className="grid grid-cols-12 gap-x-4 gap-y-2 border-b border-rule py-5 md:gap-x-6"
                  >
                    <dt className="col-span-12 font-display text-[1.35rem] leading-tight tracking-[-0.02em] md:col-span-4">
                      {group.label}
                    </dt>
                    <dd className="col-span-12 md:col-span-8">
                      <ul className="flex flex-wrap gap-x-2.5 gap-y-1.5 text-sm text-muted">
                        {group.items.map((item, index) => (
                          <li key={item}>
                            {item}
                            {index < group.items.length - 1 ? (
                              <span
                                aria-hidden="true"
                                className="ml-2.5 text-contour"
                              >
                                /
                              </span>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-sm text-muted">
                {profile.education}. Based in {profile.location}.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
