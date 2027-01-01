"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { Photo } from "./Photo";
import { Collections } from "./Collections";
import { chapters, copy, sections, type Language } from "./content";
import { Campus } from "./campus/Campus";

const membershipForm =
  "https://docs.google.com/forms/d/e/1FAIpQLSf0FQ7SsxBAd6xPIN6ZZPUKCcy1f3ZgNZ6qQygiK2feJvu-ww/viewform";

function Arrow({ turn = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      style={{ transform: `rotate(${turn}deg)` }}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

function Brand({ full = false }: { full?: boolean }) {
  return (
    <a className="brand" href="#home" target="_blank" rel="noopener noreferrer" aria-label="VISA UCR">
      {full ? (
        <Image src="/visa-ucr.png" alt="Vietnamese International Student Association" width={144} height={144} />
      ) : (
        <>
          <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
            <filter id="brand-ink" colorInterpolationFilters="sRGB">
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -5 0 4.9" />
            </filter>
          </svg>
          <span className="brand-bird">
            <Image src="/visa-ucr.png" alt="" width={72} height={72} loading="eager" />
          </span>
          <span className="brand-name">
            <Image src="/visa-ucr.png" alt="" width={160} height={160} loading="eager" />
          </span>
        </>
      )}
    </a>
  );
}

// Keep links shared before the /vi route was introduced working.
function readLanguage(): Language {
  const legacy = new URLSearchParams(window.location.search).get("lang");
  if (legacy === "vi" || legacy === "en") return legacy;
  return /^\/vi\/?$/.test(window.location.pathname) ? "vi" : "en";
}
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("visa-language", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("visa-language", notify);
  };
}

const campusPhotos = {
  study: { src: "/club-preview/rivera.webp", width: 700, height: 525 },
  mentoring: { src: "/club-preview/ace.webp", width: 1200, height: 798 },
  housing: { src: "/club-preview/pentland.webp", width: 1170, height: 500 },
};

export default function Home({
  initialLanguage,
}: {
  initialLanguage: Language;
}) {
  const language = useSyncExternalStore(subscribe, readLanguage, () => initialLanguage);
  const [menu, setMenu] = useState(false);
  const [compact, setCompact] = useState(false);
  const [current, setCurrent] = useState("home");
  useEffect(() => {
    const targets = [...sections, "join"]
      .map((id) => document.getElementById(id)!)
      .reverse();
    const update = () => {
      setCompact(window.scrollY > 64);
      const marker = window.innerHeight * 0.32;
      const section = targets.find(
        (el) => el.getBoundingClientRect().top <= marker,
      );
      setCurrent(section?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [language]);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const t = copy[language];

  useEffect(() => {
    if (menu) navigation.current?.querySelector("a")?.focus();
  }, [menu]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = t.pageDescription;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = language === "vi" ? "https://visaucr.com/vi" : "https://visaucr.com/";
  }, [language, t]);

  // Keep the current section in place when translated paragraphs change height.
  const readingPosition = useRef<{ node: Element; top: number } | null>(null);
  function switchLanguage(next: Language) {
    if (next === language) return;
    const sections = document.querySelectorAll(
      "#about, .program-heading, .chapter, .collection, #join",
    );
    const node = Array.from(sections).find(
      (el) => el.getBoundingClientRect().bottom > 80,
    );
    if (node && window.scrollY >= window.innerHeight * 0.8) {
      readingPosition.current = { node, top: node.getBoundingClientRect().top };
    }
    const url = new URL(window.location.href);
    url.pathname = next === "vi" ? "/vi" : "/";
    url.searchParams.delete("lang");
    history.replaceState(null, "", url);
    window.dispatchEvent(new Event("visa-language"));
  }
  useLayoutEffect(() => {
    const anchor = readingPosition.current;
    if (!anchor) return;
    window.scrollBy(0, anchor.node.getBoundingClientRect().top - anchor.top);
    readingPosition.current = null;
  }, [language]);

  const links = sections.map((id, index) => (
    <a
      key={id}
      href={"#" + id}
      target={id === "events" ? undefined : "_blank"}
      rel={id === "events" ? undefined : "noopener noreferrer"}
      aria-current={current === id ? "location" : undefined}
    >
      {t.nav[index]}
    </a>
  ));

  return (
    <>
      <a className="skip" href="#about">
        {t.skip}
      </a>
      <header
        data-compact={compact}
        onKeyDown={(e) => {
          if (menu && e.key === "Escape") {
            setMenu(false);
            trigger.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            setMenu(false);
        }}
      >
        <Brand />
        <nav
          id="navigation"
          ref={navigation}
          data-open={menu}
          aria-label={t.menu}
          onClick={() => setMenu(false)}
        >
          {links}
          <a className="mobile-join" href={membershipForm} target="_blank" rel="noopener noreferrer">
            {t.join}
          </a>
        </nav>
        <div className="controls">
          <div role="group" aria-label={t.language} className="languages">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4.3" ry="10" />
              <path d="M2 12h20" />
            </svg>
            <button
              lang="en"
              aria-label="English"
              aria-pressed={language === "en"}
              onClick={() => switchLanguage("en")}
            >
              EN
            </button>
            <span aria-hidden="true">/</span>
            <button
              lang="vi"
              aria-label="Tiếng Việt"
              aria-pressed={language === "vi"}
              onClick={() => switchLanguage("vi")}
            >
              VI
            </button>
          </div>
          <a className="short" href={membershipForm} target="_blank" rel="noopener noreferrer">
            {t.shortJoin}
            <Arrow turn={-45} />
          </a>
          <button
            className="toggle"
            ref={trigger}
            aria-label={t.menu}
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => setMenu(!menu)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d={menu ? "m4 4 16 16M4 20 20 4" : "M1 8h22M1 16h22"} />
            </svg>
          </button>
        </div>
      </header>
      <main
        id="home"
        lang={language}
        onClick={() => setMenu(false)}
        onAnimationEnd={(event) => {
          // Retire completed vertical reveals. Horizontal browsing stays interactive.
          // Reversing past the start also emits animationend, with zero elapsed time.
          if (
            event.elapsedTime > 0 &&
            [
              "approach",
              "trace",
              "enter-campus",
              "drift",
              "rise",
              "gallery",
              "expand",
            ].includes(event.animationName)
          ) {
            (event.target as Element).setAttribute("data-revealed", "");
          }
        }}
      >
        <div className="journey">
          <div className="scenery" aria-hidden="true">
            <Campus />
          </div>
          <section className="hero">
            <div className="wash" />
            <div className="intro">
              <p className="label" lang={language === "en" ? "vi" : "en"}>
                {t.greeting}
              </p>
              <h1>
                {t.welcome}
                <br />
                {t.beforeUcr}
                <span>
                  UCR
                  <svg viewBox="0 0 260 21" aria-hidden="true">
                    <path d="M1 16Q85 -12 255 10Q264 12 253 14Q114 4 8 20Z" />
                  </svg>
                </span>
              </h1>
              <p className="description">{t.name}</p>
              <div className="actions">
                <a className="primary" href={membershipForm} target="_blank" rel="noopener noreferrer">
                  {t.join}
                  <Arrow />
                </a>
                <a
                  className="tour"
                  href="https://virtualtour.ucr.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.tour + " — " + t.tourLabel}
                >
                  {t.tour}
                  <Arrow turn={-45} />
                </a>
              </div>
            </div>
            <div className="edge">
              <a className="learn" href="#about" target="_blank" rel="noopener noreferrer">
                <Arrow turn={90} />
                {t.learn}
              </a>
              <span>
                <svg
                  width="17"
                  height="17"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {t.landmark}
              </span>
            </div>
          </section>
          <section id="about" className="spread">
            <div className="mission-title">
              <p className="label">{t.mission}</p>
              <h2>
                {t.headline} <em>{t.accent}</em>
              </h2>
            </div>
            <figure>
              <div className="arch">
                <Photo name="welcome" alt={t.welcomeAlt} />
                <svg
                  className="sunline"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M100 100 A50 100 0 0 0 0 100"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <figcaption>{t.welcomeCaption}</figcaption>
            </figure>
            <div className="mission-body">
              <p className="prose">{t.story}</p>
              <a className="text-link" href="#programs" target="_blank" rel="noopener noreferrer">
                {t.nav[2]} <Arrow turn={90} />
              </a>
            </div>
          </section>
        </div>
        <section id="programs" aria-labelledby="program-heading">
          <div className="program-heading">
            <h2 id="program-heading">{t.programs}</h2>
          </div>
          {t.offerings.map(([title, body, label, url, resource, link], i) => {
            const chapter = chapters[i];
            return (
              <article key={chapter} className={"chapter spread " + chapter}>
                <figure>
                  <div className="arch">
                    <div className="chapter-frame">
                      {chapter === "culture" ? (
                        <Photo name="festival" alt={t.scenes[i]} />
                      ) : (
                        <Image
                          unoptimized
                          {...campusPhotos[chapter]}
                          alt={t.scenes[i]}
                        />
                      )}
                    </div>
                  </div>
                  <figcaption>{t.sceneCaptions[i]}</figcaption>
                </figure>
                <div className="chapter-copy">
                  <div className="chapter-number">
                    <span aria-hidden="true">0{i + 1}</span>
                    <span className="label">{chapter === "culture" ? t.culture : t.ucrResource}</span>
                  </div>
                  <h3>
                    <span>{title}</span>
                  </h3>
                  <p className="prose">{body}</p>
                  <div className="chapter-links">
                    <a
                      className="text-link"
                      href={url}
                      target={url === "#events" ? undefined : "_blank"}
                      rel={url === "#events" ? undefined : "noopener noreferrer"}
                    >
                      {label}
                      <Arrow turn={url.startsWith("#") ? 90 : -45} />
                    </a>
                    {link && (
                      <a className="text-link" href={link} target="_blank" rel="noopener noreferrer">
                        {resource}
                        <Arrow turn={-45} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
        <Collections language={language} />
        <section id="join" className="spread" tabIndex={-1}>
          <figure>
            <div className="arch">
              <Photo name="portrait" alt={t.portraitAlt} />
            </div>
            <figcaption>{t.portraitCaption}</figcaption>
          </figure>
          <div className="invitation">
            <p className="label">{t.membership}</p>
            <h2>
              <span>{language === "en" ? "Join" : t.shortJoin}</span>{" "}
              <em>VISA UCR</em>
            </h2>
            <p className="prose">{t.invite}</p>
            <p className="status">
              {t.status}{" "}
              <a href="https://www.instagram.com/visa__ucr/" target="_blank" rel="noopener noreferrer">
                {t.instagram}
              </a>
            </p>
            <a className="primary" href={membershipForm} target="_blank" rel="noopener noreferrer">
              {t.apply} <Arrow turn={-45} />
            </a>
            <div className="chapter-links">
              <a className="text-link" href="#events">
                {t.nav[4]} <Arrow turn={-90} />
              </a>
              <a
                className="text-link"
                href="https://virtualtour.ucr.edu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.tour + " — " + t.tourLabel}
              >
                {t.tour} <Arrow turn={-45} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="location">
          <Brand full />
          <address>
            University of California, Riverside
            <br />
            900 University Ave.
            <br />
            Riverside, CA 92521
          </address>
          <a href="https://campusmap.ucr.edu/" target="_blank" rel="noopener noreferrer">
            {t.campusMap} <Arrow turn={-45} />
          </a>
          <a href="https://www.instagram.com/visa__ucr/" target="_blank" rel="noopener noreferrer">
            {t.instagram} <Arrow turn={-45} />
          </a>
        </div>
        <nav aria-label={t.footer}>{links}</nav>
        <a href="#home" target="_blank" rel="noopener noreferrer">
          {t.back}
          <Arrow turn={-90} />
        </a>
      </footer>
    </>
  );
}
