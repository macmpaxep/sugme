import type { CSSProperties, ReactNode } from 'react';
import type { Content, Note } from './content';

const css = (o: Record<string, string | number>) => o as CSSProperties;

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const Tick = () => (
  <svg viewBox="0 0 16 16">
    <path d="m4.5 8.2 2.3 2.3 4.7-5" />
  </svg>
);

const UiIcon = ({ d }: { d: string }) => (
  <span className="ui-note__ico"><svg className="ui-icon" viewBox="0 0 16 16"><path d={d} /></svg></span>
);

function NoteIcon({ icon }: { icon: string }): ReactNode {
  if (icon === 'ui:agent') return <span className="ui-agent ui-note__av" aria-hidden="true"></span>;
  if (icon === 'ui:phone') return <UiIcon d="M5 2.5 3 4.5c0 4.5 4 8.5 8.5 8.5l2-2-2.5-2-1.5 1.5c-1.5-.5-3-2-3.5-3.5L7.5 5.5z" />;
  if (icon === 'ui:check') return <UiIcon d="m3.5 8.4 2.8 2.8 6.2-6.4" />;
  return <span className="ui-note__ico"><img src={`/assets/icons/${icon}.svg`} alt="" width="16" height="16" /></span>;
}

const Notes = ({ notes }: { notes: Note[] }) => (
  <div className="ui ui-notify" data-ui="notify" data-ui-still="">
    <ul className="ui-notify__list" data-notify-list>
      {notes.map((n) => (
        <li className="ui-note" key={n.title}>
          <NoteIcon icon={n.icon} />
          <span className="ui-note__text"><span className="ui-note__title">{n.title}<time>{n.time}</time></span><span className="ui-note__body">{n.body}</span></span>
          {n.btn ? <span className="ui-btn ui-btn--sm ui-note__btn">{n.btn}</span> : null}
        </li>
      ))}
    </ul>
  </div>
);

export default function SitePage({ t }: { t: Content }) {
  const A = t.action;
  const logoHref = '#top';
  const diagram = JSON.stringify({
    layout: 'hub',
    alt: t.services.diagram.alt,
    ground: 'none',
    motion: { pulse: 'none' },
    center: { label: 'sugme' },
    spokes: t.services.diagram.spokes,
  });
  const h = t.hero;
  const { s1, s2, s3 } = t.how;
  const f = t.book.fields;

  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">{t.skip}</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#services">{t.nav.services}</a></div>
            <div className="nav__item"><a className="nav__link" href="#how">{t.nav.how}</a></div>
            <div className="nav__item"><a className="nav__link" href="#prices">{t.nav.prices}</a></div>
            <div className="nav__item"><a className="nav__link" href="#faq">{t.nav.faq}</a></div>
          </nav>
          <a className="nav__logo" href={logoHref}><img src="/logo.svg" alt="sugme" width="115" height="28" /></a>
          <div className="nav__actions">
            <a className="nav__link nav__lang" href={t.other.href} hrefLang={t.lang === 'en' ? 'ru' : 'en'} lang={t.lang === 'en' ? 'ru' : 'en'} aria-label={t.other.name}>{t.other.label}</a>
            <a className="btn btn--primary" href="#book">{A}</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t.menu}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: split. The picture is the work: the AI assistant answering a clinic's patient late at night. */}
        <section className="hero hero--split" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">{h.h1}</h1>
                <p className="hero__lead">{h.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#book">{A}<Arrow /></a>
                  <a className="btn btn--secondary" href="#prices">{h.secondary}</a>
                </div>
              </div>
              <div className="hero__media hero__media--ui span-6 start-7" role="img" aria-label={h.aria}>
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={css({ '--fit-max': '400px', '--ax': 'max(24px, 50% - 200px)', '--ay': '128px', '--ay-sm': '24px' })}>
                    <div className="ui ui-panel ui-chat" data-ui="chat" data-ui-still="">
                      <div className="ui-head">
                        <span className="ui-agent" aria-hidden="true"></span>
                        <div className="ui-title">{h.chatTitle}</div>
                        <span className="ui-chat__online">{h.online}</span>
                        <span className="ui-spacer"></span>
                      </div>
                      <div className="ui-chat__body">
                        <div className="ui-chat__day">{h.day}</div>
                        <div className="ui-msg ui-msg--me" data-chat-q><span className="ui-msg__text">{h.q}</span></div>
                        <div className="ui-msg ui-msg--bot" data-chat-a>
                          <span className="ui-agent ui-msg__av" aria-hidden="true"></span>
                          <span className="ui-msg__col">
                            <span className="ui-chat__answer">{h.a[0]}<b>{h.a[1]}</b>{h.a[2]}</span>
                            <span className="ui-chat__srcs">
                              <span className="ui-chat__src"><svg className="ui-icon" viewBox="0 0 16 16"><path d="M2.5 3.5h11v10h-11zM2.5 6.5h11M5.5 2v3M10.5 2v3" /></svg>{h.srcCalendar}</span>
                              <span className="ui-chat__src"><svg className="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z" /><path d="M9 2.5v3h3" /></svg>{h.srcPrices}</span>
                            </span>
                          </span>
                        </div>
                        <div className="ui-msg ui-msg--me"><span className="ui-msg__text">{h.reply}</span></div>
                      </div>
                      <div className="ui-chat__input">
                        <span className="ui-chat__ph">{h.input}</span>
                        <span className="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ly-float">
                  <div className="ly-float__row"><span>{h.floatLabel}</span><span>{h.floatTime}</span></div>
                  <div className="ly-float__title">{h.floatTitle}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES: services-list beside the one still diagram of the tools it joins */}
        <section className="section" id="services" aria-labelledby="services-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="services-h">{t.services.h2}</h2>
                <p>{t.services.lead}</p>
              </div>
              <ul className="rows">
                {t.services.rows.map(([name, line, value]) => (
                  <li key={name}>
                    <span className="rows__name">{name}</span>
                    <span className="rows__value">{value}</span>
                    <p>{line}</p>
                  </li>
                ))}
              </ul>
              <p className="services__more"><a className="link" href="#prices">{t.services.more}</a></p>
            </div>
            <div className="frame frame--split frame--tools span-6 start-7">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={{ __html: diagram }} />
              </div>
            </div>
          </div>
        </section>

        {/* HOW: pinned-chapters (the dealt moment) on the inverse ground (the dealt dark band) */}
        <section className="section ground-inverse" id="how" style={css({ '--h': 2, '--hm': 2 })} data-moment="pinned-chapters" aria-labelledby="how-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="how-h">{t.how.h2}</h2>
              <ol className="mo-pc__steps">
                <li className="mo-pc__step">
                  <h3>{s1.h3}</h3>
                  <p>{s1.p}</p>
                  <figure className="mo-pc__visual mo-pc__visual--ui ground-base" role="img" aria-label={s1.aria}>
                    <div className="stage stage--fade-b">
                      <div className="at-rise fit" style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '48px' })}>
                        <Notes notes={s1.notes} />
                      </div>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>{s2.h3}</h3>
                  <p>{s2.p}</p>
                  <figure className="mo-pc__visual mo-pc__visual--ui ground-base" role="img" aria-label={s2.aria}>
                    <div className="stage stage--fade-b">
                      <div className="at-rise fit" style={css({ '--fit-max': '400px', '--ax': 'max(24px, 50% - 200px)', '--ay': '40px' })}>
                        <div className="ui ui-panel ui-chat" data-ui="chat" data-ui-still="">
                          <div className="ui-head">
                            <span className="ui-note__ico" aria-hidden="true"><img src={`/assets/icons/${s2.icon}.svg`} alt="" width="16" height="16" /></span>
                            <div className="ui-title">{s2.title}</div>
                            <span className="ui-chat__online">{h.online}</span>
                            <span className="ui-spacer"></span>
                          </div>
                          <div className="ui-chat__body">
                            <div className="ui-msg ui-msg--me"><span className="ui-msg__text">{s2.q}</span></div>
                            <div className="ui-msg ui-msg--bot">
                              <span className="ui-agent ui-msg__av" aria-hidden="true"></span>
                              <span className="ui-msg__col"><span className="ui-chat__answer">{s2.a[0]}<b>{s2.a[1]}</b>{s2.a[2]}</span></span>
                            </div>
                          </div>
                          <div className="ui-chat__input"><span className="ui-chat__ph">{s2.input}</span></div>
                        </div>
                      </div>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>{s3.h3}</h3>
                  <p>{s3.p}</p>
                  <figure className="mo-pc__visual mo-pc__visual--ui ground-base" role="img" aria-label={s3.aria}>
                    <div className="stage">
                      <div className="at-rise fit" style={css({ '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': '40px' })}>
                        <div className="ui ui-panel ui-checks" data-ui="checklist" data-ui-still="">
                          <div className="ui-checks__head"><div className="ui-title">{s3.title}</div><span className="ui-spacer"></span><div className="ui-meta" data-checks-count>{s3.count}</div></div>
                          <div className="ui-checks__bar"><i data-checks-bar style={css({ '--k': 0.4 })}></i></div>
                          <ul className="ui-checks__list">
                            {s3.items.map((it, i) => (
                              <li key={it} className={`ui-check${i < 2 ? ' is-done' : ''}`}><span className="ui-check__box"><Tick /></span><span className="ui-check__label">{it}</span></li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </figure>
                </li>
              </ol>
            </div>
            <div className="mo-pc__visuals frame ground-base"></div>
          </div>
        </section>

        {/* WORK: three live sites, each a screenshot of its first screen that opens the site */}
        <section className="section" id="work" style={css({ '--hm': 2 })} aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">{t.work.h2}</h2>
              <p>{t.work.lead}</p>
            </div>
            <div className="grid works">
              {t.work.items.map((w) => (
                <a key={w.slug} className="work span-4" href={w.url} target="_blank" rel="noopener">
                  <figure className="work__shot"><img src={`/work/${w.slug}-desktop.jpg`} alt={`${w.name}: ${w.kind}`} width="1600" height="1000" loading="lazy" decoding="async" /></figure>
                  <div className="work__text">
                    <p className="work__kind t-small muted">{w.kind}</p>
                    <h3>{w.name}</h3>
                    <p>{w.line}</p>
                    <ul className="work__tags" aria-label={t.work.visit}>{w.tags.map((g) => <li key={g}>{g}</li>)}</ul>
                    <span className="link work__go">{t.work.visit}<Arrow /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* PRICES: pricing-three, fixed prices, no switch */}
        <section className="section" id="prices" style={css({ '--hm': 2 })} aria-labelledby="prices-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="prices-h">{t.prices.h2} <span className="muted">{t.prices.muted}</span></h2>
            </div>
            <div className="grid plans">
              {t.prices.plans.map((p) => (
                <article key={p.name} className={`card card--plan span-4${p.featured ? ' is-featured' : ''}`}>
                  <h3>{p.name}</h3>
                  <p className="plan__who">{p.featured ? <><span className="badge">{t.prices.badge}</span>{' '}</> : null}{p.who}</p>
                  <ul className="plan__tools" aria-label={t.prices.toolsLabel}>
                    {p.tools.map(([icon, label]) => <li key={icon}><img src={`/assets/icons/${icon}.svg`} alt={label} width="20" height="20" /></li>)}
                  </ul>
                  <p className="price"><span className="t-stat">{p.price}</span><span className="t-small muted">{p.per}</span></p>
                  <a className="btn btn--secondary" href="#book">{p.cta}</a>
                  <ul className="checks">
                    {p.lines.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ: the page's split, every answer open */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="faq-h">{t.faq.h2}</h2>
              <p>{t.faq.lead}</p>
              <div className="faq__visual" role="img" aria-label={t.faq.aria}>
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '32px' })}>
                    <Notes notes={t.faq.notes} />
                  </div>
                </div>
              </div>
            </div>
            <div className="faq span-6 start-7">
              {t.faq.items.map(([q, a]) => (
                <div className="faq__item" key={q}><h3>{q}</h3><p>{a}</p></div>
              ))}
            </div>
          </div>
        </section>

        {/* BOOK: booking-form. Sent by fetch to /api/lead, which posts it to Telegram; the mailto is the no-JS fallback. */}
        <section className="section" id="book" style={css({ '--hm': 2 })} aria-labelledby="book-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="book-h">{A}</h2>
              <p>{t.book.lead}</p>
              <ul className="checks book__next">
                {t.book.next.map((l) => <li key={l}>{l}</li>)}
              </ul>
              <div className="faq__visual book__visual" role="img" aria-label={t.book.aria}>
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '32px' })}>
                    <Notes notes={t.book.notes} />
                  </div>
                </div>
              </div>
            </div>
            <div className="book__panel span-6 start-7">
              <form className="form" action="mailto:hello@sugme.example" method="post" encType="text/plain" data-endpoint="/api/lead" data-sent={t.book.sent} data-sending={t.book.sending} data-failed={t.book.failed} noValidate>
                <input type="hidden" name="lang" value={t.lang} />
                <input className="form__trap" type="text" name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="field"><label htmlFor="f-name">{f.name}</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>{f.nameErr}</p></div>
                <div className="field"><label htmlFor="f-email">{f.email}</label>
                  {f.contact === 'whatsapp'
                    ? <input id="f-email" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+\(\)\- ]{7,22}" placeholder={t.lang === 'ru' ? '+7' : '+1'} required aria-describedby="f-email-err" />
                    : <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />}
                  <p className="field__error" id="f-email-err" hidden>{f.emailErr}</p></div>
                <div className="field"><label htmlFor="f-site">{f.site}</label>
                  <input id="f-site" name="website" type="text" autoComplete="url" aria-describedby="f-site-err" />
                  <p className="field__error" id="f-site-err" hidden>{f.siteErr}</p></div>
                <div className="field"><label htmlFor="f-type">{f.type}</label>
                  <input id="f-type" name="business" type="text" autoComplete="organization-title" required aria-describedby="f-type-err" />
                  <p className="field__error" id="f-type-err" hidden>{f.typeErr}</p></div>
                <div className="field field--full"><label htmlFor="f-need">{f.need}</label>
                  <input id="f-need" name="need" type="text" autoComplete="off" aria-describedby="f-need-err" />
                  <p className="field__error" id="f-need-err" hidden>{f.needErr}</p></div>
                <div className="btn-row">
                  <button className="btn btn--primary" type="submit">{A}</button>
                  <a className="btn btn--secondary btn--wa" href={`https://wa.me/77753928056?text=${encodeURIComponent(t.book.waText)}`} target="_blank" rel="noopener"><img src="/assets/icons/whatsapp-icon.svg" alt="" width="18" height="18" />{t.book.wa}</a>
                </div>
                <p className="form__status" role="status" data-form-status></p>
                <p className="t-small muted">{t.book.reply}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">{t.close.h2}</h2>
              <p>{t.close.lead}</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#book">{A}<Arrow /></a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href={logoHref}><img src="/logo.svg" alt="sugme" width="115" height="28" /></a>
                <p className="footer__lede">{t.footer.lede}</p>
              </div>
              {t.footer.cols.map((c) => (
                <div className="span-2 footer__col" key={c.h3}><h3>{c.h3}</h3><ul>{c.links.map(([href, label]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></div>
              ))}
            </div>
            <div className="footer__legal">
              <span>{t.footer.legal}</span>
              <a className="footer__lang" href={t.other.href} hrefLang={t.lang === 'en' ? 'ru' : 'en'} lang={t.lang === 'en' ? 'ru' : 'en'}>{t.other.name}</a>
            </div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href="#book">{A}</a>
      </nav>
    </>
  );
}
