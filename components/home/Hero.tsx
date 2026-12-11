import Image from 'next/image';
import Link from 'next/link';

function ArrowRight() {
  return (
    <svg className="rh-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilmReel() {
  return (
    <svg
      className="rh-divider-icon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="5.6" r="1.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18.4" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="18.4" r="1.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="5.6" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function Clapperboard() {
  return (
    <svg className="rh-service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M4 10V7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v3M4 7l3-3M10 7l3-3M16 7l3-3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Camera() {
  return (
    <svg className="rh-service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PlayCircle() {
  return (
    <svg className="rh-service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M10.2 9.2v5.6L15 12l-4.8-2.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg className="rh-scroll-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m7 10 5 5 5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SERVICES = [
  { icon: <Clapperboard />, label: 'Cinematic Films' },
  { icon: <Camera />, label: 'Creative Production' },
  { icon: <PlayCircle />, label: 'Visual Stories' },
];

export default function Hero() {
  return (
    <section className="hero rh-hero" id="hero">
      <div className="rh-bg" aria-hidden="true">
        <Image
          src="/images/IMG_8245.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="rh-bg-img"
        />
      </div>

      <div className="rh-overlay rh-overlay-dark" aria-hidden="true" />
      <div className="rh-overlay rh-overlay-top" aria-hidden="true" />
      <div className="rh-overlay rh-overlay-bottom" aria-hidden="true" />
      <div className="rh-overlay rh-overlay-warm" aria-hidden="true" />

      <div className="rh-content">
        <p className="rh-eyebrow rh-anim" style={{ animationDelay: '0.15s' }}>
          <span className="rh-eyebrow-line" aria-hidden="true" />
          <span>Professional Film &amp; Media Production</span>
          <span className="rh-eyebrow-line" aria-hidden="true" />
        </p>

        <h1 className="rh-title rh-anim" style={{ animationDelay: '0.27s' }}>
          Stories That Matter
        </h1>

        <p className="rh-subtitle rh-anim" style={{ animationDelay: '0.39s' }}>
          Moments That Last Forever.
        </p>

        <div className="rh-divider rh-anim" style={{ animationDelay: '0.51s' }} aria-hidden="true">
          <span className="rh-divider-line" />
          <FilmReel />
          <span className="rh-divider-line" />
        </div>

        <p className="rh-description rh-anim" style={{ animationDelay: '0.63s' }}>
          From cinematic wedding films to corporate videos and event coverage — we
          craft compelling visual stories that captivate audiences and elevate your
          brand.
        </p>

        <div className="rh-actions rh-anim" style={{ animationDelay: '0.75s' }}>
          <Link href="/portfolio" className="rh-btn rh-btn-primary">
            <span>Explore Our Work</span>
            <ArrowRight />
          </Link>
          <Link href="/booking" className="rh-btn rh-btn-outline">
            <span>Book a Project</span>
          </Link>
        </div>
      </div>

      <div className="rh-services" aria-label="Our services">
        {SERVICES.map((service, i) => (
          <div className="rh-service" key={service.label}>
            {i > 0 && <span className="rh-service-sep" aria-hidden="true" />}
            {service.icon}
            <span className="rh-service-label">{service.label}</span>
          </div>
        ))}
      </div>

      <a href="#gallery" className="rh-scroll" aria-label="Scroll to explore">
        <span className="rh-scroll-capsule">
          <ChevronDown />
        </span>
      </a>
    </section>
  );
}
