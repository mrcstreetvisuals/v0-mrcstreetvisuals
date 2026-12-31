import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { Itinerary } from "@/components/frame-collective/itinerary"
import {
  collectiveImages,
  essentials,
  experienceItems,
  pillars,
} from "@/lib/frame-collective"

const APPLY_WHATSAPP = `https://wa.me/212643858432?text=${encodeURIComponent(
  "Hi! I'd like to apply for MRC Frame Collective. Here's a little about me and my work:",
)}`
const APPLY_EMAIL = `mailto:mrcstreetvisuals@gmail.com?subject=${encodeURIComponent(
  "MRC Frame Collective — Application",
)}`

const marqueeItems = [
  "Put down the camera",
  "Get in the frame",
  "Six days",
  "Six photographers",
  "One collective",
  "Morocco",
]

type SectionHeadProps = {
  index: string
  label: string
  id: string
  title: ReactNode
  lead?: string
}

function SectionHead({ index, label, id, title, lead }: SectionHeadProps) {
  return (
    <header className="mfc-section-head">
      <div className="mfc-section-meta">
        <span className="mfc-section-index">{index}</span>
        <p className="mfc-eyebrow">{label}</p>
      </div>
      <h2 id={id} className="mfc-display mfc-h2">
        {title}
      </h2>
      {lead ? <p className="mfc-lead">{lead}</p> : null}
    </header>
  )
}

export default function FrameCollectivePage() {
  const year = new Date().getFullYear()

  return (
    <>
      <header className="mfc-header">
        <div className="mfc-wrap mfc-header-inner">
          <Link href="/" className="mfc-header-brand" aria-label="mrcstreetvisuals — back to the main site">
            <Image
              src="/images/mrcstreetvisuals-logo.png"
              alt=""
              width={32}
              height={32}
              className="mfc-header-logo"
            />
            <span className="mfc-header-domain">mrcstreetvisuals</span>
            <span className="mfc-header-divider" aria-hidden="true">
              /
            </span>
            <span className="mfc-header-project">Frame Collective</span>
          </Link>

          <nav aria-label="Frame Collective sections" className="mfc-header-nav">
            <a href="#idea">The Idea</a>
            <a href="#experience">The Experience</a>
            <a href="#days">Six Days</a>
            <a href="#details">Details</a>
          </nav>

          <a href="#apply" className="mfc-header-cta">
            Apply
          </a>
        </div>
      </header>

      <main>
        {/* 01 — Hero */}
        <section className="mfc-hero" aria-labelledby="hero-title">
          <div className="mfc-hero-media">
            <Image
              src={collectiveImages.hero.src}
              alt={collectiveImages.hero.alt}
              fill
              priority
              fetchPriority="high"
              quality={72}
              sizes="100vw"
            />
          </div>

          <div className="mfc-wrap mfc-hero-inner">
            <div className="mfc-hero-top">
              <p className="mfc-eyebrow">A creative photography experience in Morocco</p>
              <p className="mfc-hero-coords">Tamraght · Taghazout · Timlaline · Tifnit</p>
            </div>

            <div className="mfc-hero-body">
              <div>
                <h1 id="hero-title" className="mfc-display mfc-hero-title">
                  <span>MRC</span>
                  <span>Frame</span>
                  <span>Collective</span>
                </h1>
                <p className="mfc-hero-strap">Six days. Six photographers. One collective.</p>
              </div>

              <div className="mfc-hero-aside">
                <p className="mfc-display mfc-hero-slogan">
                  <span>Put down the camera.</span>
                  <span className="mfc-hero-slogan-accent">Get in the frame.</span>
                </p>
                <p className="mfc-hero-lead">
                  You&apos;re always behind the camera. This time, be part of the picture.
                </p>
                <div className="mfc-actions">
                  <a href="#idea" className="mfc-btn mfc-btn-solid">
                    Discover the experience
                  </a>
                  <a href="#apply" className="mfc-btn mfc-btn-ghost">
                    Apply for a spot
                  </a>
                </div>
                <p className="mfc-hero-credit">
                  Organized by MrcStreetVisuals
                  <br />
                  In collaboration with Desart Hostel
                </p>
              </div>
            </div>

            <div className="mfc-hero-foot">
              <a href="#idea" className="mfc-scroll">
                <span className="mfc-scroll-line" aria-hidden="true" />
                <span>Scroll</span>
              </a>
              <p className="mfc-hero-foot-note">Six photographers maximum · By application</p>
            </div>
          </div>
        </section>

        <div className="mfc-ribbon" aria-hidden="true">
          <div className="mfc-ribbon-track">
            {[0, 1].map((group) => (
              <div className="mfc-ribbon-group" key={group}>
                {marqueeItems.map((item) => (
                  <span className="mfc-ribbon-item" key={`${group}-${item}`}>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 02 — The Idea */}
        <section id="idea" className="mfc-section" aria-labelledby="idea-title">
          <div className="mfc-wrap">
            <SectionHead
              index="02"
              label="The Idea"
              id="idea-title"
              title={
                <>
                  You&apos;re always behind the camera.
                  <span className="mfc-h2-soft">What about in front of it?</span>
                </>
              }
              lead="The people who make the photographs deserve to be in a them also. Six photographers, six perspectives, and one shared rule: everyone shoots, everyone is shot."
            />

            <div className="mfc-collage">
              <figure className="mfc-collage-fig mfc-collage-a mfc-rise">
                <div className="mfc-frame">
                  <Image
                    src={collectiveImages.ideaPortrait.src}
                    alt={collectiveImages.ideaPortrait.alt}
                    fill
                    sizes="(min-width: 768px) 32vw, 92vw"
                  />
                </div>
                <figcaption className="mfc-caption">
                  <span className="mfc-caption-num">Fig. 01</span>
                  <span>A portrait, made by someone else</span>
                </figcaption>
              </figure>

              <figure className="mfc-collage-fig mfc-collage-b mfc-rise">
                <div className="mfc-frame">
                  <Image
                    src={collectiveImages.ideaRest.src}
                    alt={collectiveImages.ideaRest.alt}
                    fill
                    sizes="(min-width: 768px) 42vw, 92vw"
                  />
                </div>
                <figcaption className="mfc-caption">
                  <span className="mfc-caption-num">Fig. 02</span>
                  <span>Between two frames</span>
                </figcaption>
              </figure>

              <figure className="mfc-collage-fig mfc-collage-c mfc-rise">
                <div className="mfc-frame">
                  <Image
                    src={collectiveImages.ideaCollective.src}
                    alt={collectiveImages.ideaCollective.alt}
                    fill
                    sizes="(min-width: 768px) 42vw, 60vw"
                  />
                </div>
                <figcaption className="mfc-caption">
                  <span className="mfc-caption-num">Fig. 03</span>
                  <span>The collective</span>
                </figcaption>
              </figure>
            </div>

            <div className="mfc-idea-body">
              <div className="mfc-prose">
                <p className="mfc-prose-lead">
                  Photographers spend their time documenting everyone else&apos;s lives — the
                  portraits, the parties, the sunsets, the friends. Somewhere along the way, you
                  become the one person missing from your own archive.
                </p>
                <p>
                  MRC Frame Collective changes that. For six days in Morocco, six photographers
                  photograph each other — in the surf, in the streets, in the desert, wherever the
                  light happens to fall.
                </p>
                <p>
                  Everyone shoots. Everyone is shot. You go home with portraits of yourself
                  you&apos;d actually use, a new way of seeing, and five people who understand why
                  you do this.
                </p>
              </div>

              <ol className="mfc-pillars">
                {pillars.map((pillar) => (
                  <li className="mfc-pillar" key={pillar.number}>
                    <span className="mfc-pillar-num">{pillar.number}</span>
                    <div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 03 — The Experience */}
        <section id="experience" className="mfc-section" aria-labelledby="experience-title">
          <div className="mfc-wrap">
            <SectionHead
              index="03"
              label="The Experience"
              id="experience-title"
              title="More than a photography trip."
              lead="A retreat balanced between photography, adventure, relaxation and community — with room for a camera in your hand and room to leave it in your bag."
            />

            <div className="mfc-exp-grid">
              {experienceItems.map((item, index) => (
                <figure
                  className={`mfc-exp mfc-exp-${index + 1} mfc-rise`}
                  key={item.label}
                >
                  <div className="mfc-frame">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 960px) 48vw, (min-width: 640px) 48vw, 92vw"
                    />
                  </div>
                  <figcaption className="mfc-exp-caption">
                    <span className="mfc-exp-num">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{item.label}</h3>
                      <p>{item.text}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — Six Days in Morocco */}
        <section id="days" className="mfc-section" aria-labelledby="days-title">
          <div className="mfc-wrap">
            <SectionHead
              index="04"
              label="The Itinerary"
              id="days-title"
              title="Six days in Morocco."
              lead="One collective, six days, a different kind of frame each day. Choose a day to see what it holds."
            />
            <Itinerary />
          </div>
        </section>

        {/* 05 — The Details */}
        <section id="details" className="mfc-section" aria-labelledby="details-title">
          <div className="mfc-wrap">
            <SectionHead
              index="05"
              label="The Details"
              id="details-title"
              title="The essentials."
              lead="Small on purpose. Everything about this week is built around six people and one shared frame."
            />

            <div className="mfc-essentials">
              {essentials.map((item) => (
                <article className="mfc-essential" key={item.kicker}>
                  <p className="mfc-essential-kicker">{item.kicker}</p>
                  <h3 className="mfc-display mfc-essential-title">{item.title}</h3>
                  <p className="mfc-essential-text">{item.text}</p>
                </article>
              ))}
            </div>

            <div className="mfc-notes">
              <div className="mfc-statement">
                <p className="mfc-display mfc-statement-title">Not a photography course.</p>
                <p className="mfc-statement-text">
                  It&apos;s a creative community, a photography adventure, a cultural exploration
                  and a travel experience — six days spent photographing each other in a country
                  that gives you something to shoot at every turn.
                </p>
              </div>

              <div className="mfc-for">
                <p className="mfc-eyebrow">Who it&apos;s for</p>
                <ul className="mfc-for-list">
                  <li>Photographers who are tired of always being the one behind the camera.</li>
                  <li>Creatives who want honest photographs of themselves in real places.</li>
                  <li>
                    Visual storytellers who&apos;d rather spend six days with five people than five
                    minutes with five hundred.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 06 — Apply */}
        <section id="apply" className="mfc-apply" aria-labelledby="apply-title">
          <div className="mfc-apply-media">
            <Image
              src={collectiveImages.applyBackdrop.src}
              alt={collectiveImages.applyBackdrop.alt}
              fill
              sizes="100vw"
              quality={60}
            />
          </div>

          <div className="mfc-wrap mfc-apply-inner">
            <div>
              <div className="mfc-section-meta">
                <span className="mfc-section-index">06</span>
                <p className="mfc-eyebrow">Apply</p>
              </div>
              <h2 id="apply-title" className="mfc-display mfc-apply-title">
                Six spots.
                <span className="mfc-h2-soft">One collective.</span>
              </h2>
              <p className="mfc-apply-copy">
                Tell us who you are, what you shoot and why you want to be in the frame this time.
                Applications go straight to MrcStreetVisuals — we reply to every message.
              </p>
              <div className="mfc-actions mfc-apply-actions">
                <a
                  href={APPLY_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfc-btn mfc-btn-solid"
                >
                  Apply on WhatsApp
                </a>
                <a href={APPLY_EMAIL} className="mfc-btn mfc-btn-ghost">
                  Email your application
                </a>
              </div>
            </div>

            <div>
              <ol className="mfc-steps">
                <li className="mfc-step">
                  <span className="mfc-step-num">01</span>
                  <p>Message us on WhatsApp or send an email.</p>
                </li>
                <li className="mfc-step">
                  <span className="mfc-step-num">02</span>
                  <p>Share your portfolio, your Instagram or a few favourite images.</p>
                </li>
                <li className="mfc-step">
                  <span className="mfc-step-num">03</span>
                  <p>We&apos;ll reply personally and confirm your spot.</p>
                </li>
              </ol>
              <p className="mfc-apply-credit">
                Organized by MrcStreetVisuals
                <br />
                In collaboration with Desart Hostel
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mfc-footer">
        <div className="mfc-wrap">
          <div className="mfc-footer-top">
            <p className="mfc-display mfc-footer-title">MRC Frame Collective</p>
            <p className="mfc-footer-sub">
              Organized by MrcStreetVisuals
              <br />
              In collaboration with Desart Hostel
            </p>
          </div>
          <div className="mfc-footer-bottom">
            <nav aria-label="Footer">
              <ul className="mfc-footer-links">
                <li>
                  <Link href="/">mrcstreetvisuals.com</Link>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/_mrcstreetvisuals_/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/212643858432"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="mailto:mrcstreetvisuals@gmail.com">Email</a>
                </li>
                <li>
                  <a href="#apply">Apply</a>
                </li>
              </ul>
            </nav>
            <p className="mfc-footer-copy">© {year} MrcStreetVisuals</p>
          </div>
        </div>
      </footer>
    </>
  )
}
