import Image from "next/image";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { copy, type Language } from "./content";

import { events, type ClubEvent } from "./events";
import { Photo } from "./Photo";

const storyArt = [
  "tabling",
  "newcomers",
  "blossoms",
  "backdrop",
  "ribbon",
  "coffee",
];

function Collection({
  language,
  id,
  heading,
  after,
  before,
  children,
}: {
  language: Language;
  id: "stories" | "events";
  heading: ReactNode;
  after?: ReactNode;
  before?: ReactNode;
  children: ReactNode;
}) {
  const t = copy[language];
  const rail = useRef<HTMLUListElement>(null);
  const [atStart, setStart] = useState(true);
  const [atEnd, setEnd] = useState(false);
  useEffect(() => {
    const list = rail.current!;
    const measure = () => {
      setStart(list.scrollLeft < 2);
      setEnd(list.scrollWidth - list.clientWidth - list.scrollLeft < 2);
    };
    // Clipped, offscreen photos may otherwise stay unloaded until a fast swipe.
    const warm = window.IntersectionObserver
      ? new IntersectionObserver(
          ([entry], observer) => {
            if (!entry.isIntersecting) return;
            list.querySelectorAll("img").forEach((photo) => {
              photo.loading = "eager";
            });
            observer.disconnect();
          },
          { rootMargin: "300px 0px" },
        )
      : undefined;
    warm?.observe(list);
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      warm?.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, [id]);

  function move(direction: number) {
    const list = rail.current!;
    const cards = Array.from(list.children) as HTMLElement[];
    const starts = cards.map((card) => card.offsetLeft - cards[0].offsetLeft);
    const next = (direction > 0 ? starts : starts.reverse()).find(
      (x) => (x - list.scrollLeft) * direction > 2,
    );
    list.scrollTo({ left: next ?? (direction > 0 ? list.scrollWidth : 0) });
  }

  return (
    <section id={id} className="collection" aria-labelledby={id + "-title"}>
      <div className="collection-head">
        <div>{heading}</div>
        <div className="browse">
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              aria-label={dir < 0 ? t.previous : t.next}
              aria-controls={id + "-list"}
              disabled={dir < 0 ? atStart : atEnd}
              onClick={() => move(dir)}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      {before}
      <ul
        className={id === "events" ? "rail event-timeline" : "rail"}
        tabIndex={0}
        ref={rail}
        id={id + "-list"}
        aria-labelledby={id === "events" ? "recaps" : id + "-title"}
        onFocus={(event) => event.currentTarget.classList.remove("arriving")}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
          } else if (e.key === "Home" || e.key === "End") {
            e.preventDefault();
            e.currentTarget.scrollTo({
              left: e.key === "Home" ? 0 : e.currentTarget.scrollWidth,
            });
          }
        }}
      >
        {children}
      </ul>
      {after}
    </section>
  );
}

export function Collections({ language }: { language: Language }) {
  const t = copy[language];
  const reader = useRef<HTMLDialogElement>(null);
  const photoReader = useRef<HTMLDialogElement>(null);
  const lastPhotoTrigger = useRef<HTMLElement | null>(null);
  const [selected, select] = useState<number | null>(null);
  const [photoSelection, setPhotoSelection] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const enhanced = useSyncExternalStore(subscribe, canOpenDialog, staticPage);
  const current = selected === null ? null : events[selected];
  const galleryPhotos = current?.cover
    ? [current.cover, ...(current.photos ?? [])]
    : current?.photos ?? [];

  function read(index: number, updateUrl = true) {
    const normalized = (index + events.length) % events.length;
    select(normalized);
    if (updateUrl) history.pushState(null, "", `#story-${events[normalized].slug}`);
  }

  function openPhoto(index: number, trigger: HTMLElement) {
    lastPhotoTrigger.current = trigger;
    setPhotoSelection(index);
  }

  useLayoutEffect(() => {
    if (selected === null) return;
    const dialog = reader.current!;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }, [selected]);

  useLayoutEffect(() => {
    if (photoSelection !== null && !photoReader.current?.open)
      photoReader.current?.showModal();
  }, [photoSelection]);

  useEffect(() => {
    const syncHash = () => {
      const slug = window.location.hash.match(/^#story-(.+)$/)?.[1];
      if (slug) {
        const index = events.findIndex((item) => item.slug === slug);
        if (index >= 0) read(index, false);
      } else if (reader.current?.open) reader.current.close();
    };
    syncHash();
    window.addEventListener("popstate", syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("popstate", syncHash);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  // A timed stagger lets the photos settle even if scrolling stops mid-entry.
  useEffect(() => {
    const events = document.getElementById("events-list");
    if (!events || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.18) return;
        observer.disconnect();
        if (
          !matchMedia("(prefers-reduced-motion: reduce)").matches &&
          !events.closest(":target") &&
          !events.matches(":focus-within")
        )
          events.classList.add("arriving");
      },
      { threshold: 0.18 },
    );
    observer.observe(events);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Collection
        id="stories"
        language={language}
        heading={
          <>
            <p className="label">{t.community}</p>
            <h2 id="stories-title">{t.stories}</h2>
            <p className="context">{t.themes}</p>
          </>
        }
      >
        {t.cards.map(([theme, title, body, alt], i) => (
          <li key={storyArt[i]}>
            <div className="arch">
              <Photo small name={storyArt[i]} alt={alt} />
            </div>
            <p className="category">{theme}</p>
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        ))}
      </Collection>
      <Collection
        id="events"
        language={language}
        heading={
          <>
            <p className="label" id="recaps">
              {t.calendar}
            </p>
            <h2 id="events-title">{t.events}</h2>
          </>
        }
        before={
          <div className="upcoming">
            <h3>{t.upcoming}</h3>
            <p>{t.empty}</p>
            <a href="#join">{t.joinNext}</a>
          </div>
        }
        after={
          <details className="all-events">
            <summary>{t.allPast}</summary>
            <ol>{events.map((item, index) => <li key={item.slug}><button onClick={() => read(index)}>{item[language].title}</button><span>{item[language].meta}</span></li>)}</ol>
          </details>
        }
      >
        {events.map((item, index) => {
          const story = item[language];
          return (
            <li
              key={item.art}
              onKeyDown={(e) => {
                if (e.target instanceof HTMLElement && e.target.closest(".event-gallery"))
                  return;
                if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
                  return;
                e.preventDefault();
                e.stopPropagation();
                const card = e.currentTarget;
                const next =
                  e.key === "Home"
                    ? card.parentElement?.firstElementChild
                    : e.key === "End"
                      ? card.parentElement?.lastElementChild
                      : e.key === "ArrowLeft"
                        ? card.previousElementSibling
                        : card.nextElementSibling;
                const control = next?.querySelector<HTMLElement>(".read-story");
                if (control) {
                  control.focus({ preventScroll: true });
                  next?.scrollIntoView({ block: "nearest", inline: "start" });
                }
              }}
            >
              <EventMeta item={item} language={language} />
              <EventImage item={item} language={language} />
              <h3>{story.title}</h3>
              <p className="event-summary">{story.summary}</p>
              {enhanced ? (
                <button
                  className="read-story"
                  aria-haspopup="dialog"
                  aria-label={t.read + " — " + story.title}
                  onClick={() => read(index)}
                >
                  {t.read}
                  <span aria-hidden="true">↗</span>
                </button>
              ) : (
                <details>
                  <summary className="read-story">{t.read}</summary>
                  <EventText item={item} language={language} />
                  <EventGallery item={item} language={language} onPhoto={openPhoto} />
                  <Highlights item={item} language={language} />
                </details>
              )}
            </li>
          );
        })}
      </Collection>
      <dialog
        ref={reader}
        className="event-reader"
        aria-labelledby="reader-title"
        onClose={() => {
          select(null);
          if (window.location.hash.startsWith("#story-"))
            history.replaceState(null, "", `${window.location.pathname}${window.location.search}#events`);
        }}
        onKeyDown={(e) => {
          if (selected === null) return;
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            read(selected + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const box = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom
          )
            e.currentTarget.close();
        }}
      >
        <div className="reader-tools">
          <button
            className="reader-close"
            aria-label={t.close}
            onClick={() => reader.current?.close()}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="m3 3 14 14M17 3 3 17" />
            </svg>
          </button>
          <span>{t.recap}</span>
          <span className="reader-count" aria-live="polite">
            {(selected ?? 0) + 1} / {events.length}
          </span>
          <button className="copy-story" onClick={async () => {
            try { await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?lang=${language}#story-${current!.slug}`); setCopied(true); }
            catch { setCopied(false); }
          }}>{copied ? t.copied : t.copyStory}</button>
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              aria-label={dir === 1 ? t.nextEvent : t.previousEvent}
              onClick={() => read((selected ?? 0) + dir)}
            >
              <svg
                width="20"
                height="20"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
              >
                <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>
          ))}
        </div>
        {current && (
          <article key={current.art}>
            <figure>
              <EventImage item={current} language={language} detail />
              {current[language].caption && (
                <figcaption>{current[language].caption}</figcaption>
              )}
            </figure>
            <div>
              <EventMeta item={current} language={language} />
              <h2 id="reader-title" aria-live="polite">
                {current[language].title}
              </h2>
              <EventText item={current} language={language} />
            </div>
            <EventGallery item={current} language={language} onPhoto={openPhoto} />
            <Highlights item={current} language={language} />
          </article>
        )}
      </dialog>
      <dialog ref={photoReader} className="photo-reader" aria-label={t.eventPhotos}
        onClose={() => { setPhotoSelection(null); requestAnimationFrame(() => lastPhotoTrigger.current?.focus()); }}
        onKeyDown={(event) => {
          if (photoSelection === null || !galleryPhotos.length) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            setPhotoSelection((photoSelection + (event.key === "ArrowRight" ? 1 : galleryPhotos.length - 1)) % galleryPhotos.length);
          }
        }}>
        {photoSelection !== null && galleryPhotos[photoSelection] && current && <>
          <div className="photo-tools"><span>{photoSelection + 1} / {galleryPhotos.length}</span><button aria-label={t.close} onClick={() => photoReader.current?.close()}>×</button></div>
          <button className="photo-step photo-prev" aria-label={t.previousPhoto} onClick={() => setPhotoSelection((photoSelection + galleryPhotos.length - 1) % galleryPhotos.length)}>‹</button>
          <figure>
            <Image src={galleryPhotos[photoSelection].src} width={galleryPhotos[photoSelection].width} height={galleryPhotos[photoSelection].height} className="full-photo" alt={galleryPhotos[photoSelection].alt[language]} unoptimized />
            <figcaption>{galleryPhotos[photoSelection].caption?.[language] ?? galleryPhotos[photoSelection].alt[language]}</figcaption>
          </figure>
          <button className="photo-step photo-next" aria-label={t.nextPhoto} onClick={() => setPhotoSelection((photoSelection + 1) % galleryPhotos.length)}>›</button>
        </>}
      </dialog>
    </>
  );
}

// Keep native disclosures in the initial HTML and on browsers without modal dialogs.
const subscribe = () => () => {};
const canOpenDialog = () =>
  typeof HTMLDialogElement !== "undefined" &&
  typeof HTMLDialogElement.prototype.showModal === "function";
const staticPage = () => false;

type EntryProps = { item: ClubEvent; language: Language };

function EventImage({
  item,
  language,
  detail,
}: EntryProps & { detail?: boolean }) {
  const story = item[language];
  const name = detail && item.detailArt ? item.detailArt : item.art;
  return (
    <div className="arch">
      {item.cover ? (
        <Image
          src={item.cover.src}
          width={item.cover.width}
          height={item.cover.height}
          className="event-cover"
          style={{ objectPosition: item.cover.objectPosition ?? "center 72%" }}
          alt={item.cover.alt[language]}
          unoptimized
        />
      ) : (
        <Photo
          small
          name={name}
          alt={detail && story.detailAlt ? story.detailAlt : story.alt}
        />
      )}
    </div>
  );
}

function EventMeta({ item, language }: EntryProps) {
  const text = item[language].meta;
  return (
    <p className="category">
      {item.date ? <time dateTime={item.date}>{text}</time> : text}
    </p>
  );
}

function EventText({ item, language }: EntryProps) {
  const story = item[language];
  return (
    <div className="event-copy">
      {story.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function EventGallery({ item, language, onPhoto }: EntryProps & {
  onPhoto: (index: number, trigger: HTMLElement) => void;
}) {
  const photos = item.cover ? [item.cover, ...(item.photos ?? [])] : item.photos ?? [];
  if (!photos.length) return null;

  return (
    <section className="event-gallery">
      <h3>{copy[language].eventPhotos}</h3>
      <ul className="event-gallery-grid">
        {photos.map(({ src, width, height, alt, caption }, index) => (
          <li key={src}>
            <button type="button" onClick={(event) => onPhoto(index, event.currentTarget)} aria-label={`${alt[language]} (${index + 1} / ${photos.length})`}>
              <Image unoptimized src={src} width={width} height={height} alt={alt[language]} />
              <span>{caption?.[language] ?? alt[language]}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Highlights({ item, language }: EntryProps) {
  return (
    <div className="highlights">
      <h3>{copy[language].highlights}</h3>
      <ul>
        {item[language].highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}
