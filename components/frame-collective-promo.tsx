import Image from "next/image"
import Link from "next/link"
import { GradualBlurWrapper } from "@/components/gradual-blur-wrapper"

export function FrameCollectivePromo() {
  return (
    <section id="frame-collective" className="fc-promo" aria-labelledby="fc-promo-title">
      <div className="fc-promo-media">
        <Image
          src="/images/shop/sunset-couple-surfboards.jpg"
          alt="Two surfers sitting on their boards on a Moroccan beach at sunset"
          fill
          sizes="100vw"
          quality={72}
          className="fc-promo-image"
        />
      </div>
      <div className="fc-promo-scrim" aria-hidden="true" />

      <div className="fc-promo-inner">
        <GradualBlurWrapper
          blurAmount={12}
          duration={1100}
          delay={100}
          animationType="blur-slide"
          direction="up"
          threshold={0.15}
          triggerOnce={false}
          reverseOnExit={true}
        >
          <div className="fc-promo-copy">
            <p className="fc-promo-eyebrow">MRC Frame Collective</p>
            <h2 id="fc-promo-title" className="fc-promo-title">
              Put down the camera.
              <span className="fc-promo-title-soft">Get in the frame.</span>
            </h2>
          </div>
        </GradualBlurWrapper>

        <GradualBlurWrapper
          className="fc-promo-aside"
          blurAmount={10}
          duration={900}
          delay={250}
          animationType="blur-fade"
          threshold={0.15}
          triggerOnce={false}
          reverseOnExit={true}
        >
          <p className="fc-promo-lead">A six-day creative photography experience in Morocco.</p>
          <p className="fc-promo-line">Six photographers. Six days. One collective.</p>
          <Link href="/frame-collective" className="fc-promo-cta">
            <span>Discover Frame Collective</span>
            <span className="fc-promo-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <p className="fc-promo-credit">
            Organized by MrcStreetVisuals
            <br />
            In collaboration with Desart Hostel
          </p>
        </GradualBlurWrapper>
      </div>
    </section>
  )
}
