import type { CSSProperties } from 'react';

const css = (o: Record<string, string | number>) => o as CSSProperties;

const MAIN_ACTION = 'Book a growth call';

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

const services = [
  ['Websites', 'Mobile-first sites with online booking.', 'from $490'],
  ['AI assistants', 'Replies and books on your site, WhatsApp and Instagram.', 'from $800 + $99/mo'],
  ['CRM setup', 'HubSpot or Pipedrive, with reminders built in.', 'from $600'],
  ['Paid ads', 'Google and Meta campaigns, judged by booked visits.', 'from $450/mo'],
  ['Local SEO', 'Your Maps listing, reviews and local pages.', 'from $400/mo'],
  ['Content', 'Posts and short videos built on real client questions.', 'from $400/mo'],
];

const toolsDiagram = JSON.stringify({
  layout: 'hub',
  alt: 'sugme connects Google Ads, Meta, Instagram, WhatsApp, Google Maps, HubSpot and Pipedrive into one system.',
  ground: 'none',
  motion: { pulse: 'none' },
  center: { label: 'sugme' },
  spokes: [
    { label: 'Google Ads', icon: 'google-ads' },
    { label: 'Meta', icon: 'meta-icon' },
    { label: 'Instagram', icon: 'instagram-icon' },
    { label: 'WhatsApp', icon: 'whatsapp-icon' },
    { label: 'Google Maps', icon: 'google-maps' },
    { label: 'HubSpot', icon: 'hubspot' },
    { label: 'Pipedrive', icon: 'pipedrive' },
  ],
});

const plans: { name: string; who: string; price: string; per: string; cta: string; featured?: boolean; tools: string[][]; lines: string[] }[] = [
  {
    name: 'Launch',
    who: 'For a business starting from scratch.',
    price: '$1,900',
    per: 'one-time',
    cta: 'Start with Launch',
    tools: [['nextjs-icon', 'Next.js'], ['hubspot', 'HubSpot'], ['pipedrive', 'Pipedrive'], ['google-maps', 'Google Maps'], ['google-analytics', 'Google Analytics']],
    lines: [
      'Website of 5 to 7 pages',
      'AI assistant on your site',
      'CRM setup in HubSpot or Pipedrive',
      'Analytics, call tracking and Maps listing',
    ],
  },
  {
    name: 'Growth',
    who: 'For a steady flow of new bookings.',
    price: '$990',
    per: 'a month',
    cta: 'Start with Growth',
    tools: [['google-ads', 'Google Ads'], ['meta-icon', 'Meta'], ['instagram-icon', 'Instagram'], ['whatsapp-icon', 'WhatsApp']],
    featured: true,
    lines: [
      'Google and Meta ads, spend up to $5,000 a month',
      'Local SEO and eight posts or videos a month',
      'AI assistant tuning, monthly report and call',
      'Three months, then month to month',
    ],
  },
  {
    name: 'Scale',
    who: 'For several locations or bigger ad budgets.',
    price: '$1,990',
    per: 'a month, from',
    cta: 'Start with Scale',
    tools: [['google-ads', 'Google Ads'], ['meta-icon', 'Meta'], ['tiktok-icon', 'TikTok'], ['youtube-icon', 'YouTube'], ['zapier-icon', 'Zapier']],
    lines: [
      'Everything in Growth, for several locations',
      'Video content and automations',
      'A/B tests on pages and ads',
      'Ad spend above $5,000 a month, paid to Google and Meta',
    ],
  },
];

const faq = [
  ['Will the assistant sound like a robot?', 'No. We write its replies with you, from your prices and your own answers. It hands the chat to a person when it should.'],
  ['Is ad spend included?', 'No. You pay Google and Meta directly, so the ad accounts and their data stay yours.'],
  ['How long is the contract?', 'Launch is a one-time project. Growth and Scale run three months, then month to month.'],
  ['Where is the team?', 'We work remotely from Kazakhstan and hold calls in your working hours, in English.'],
  ['What happens to client data?', 'We sign a data processing agreement and follow GDPR for clients in Europe.'],
];

export default function Home() {
  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#services">Services</a></div>
            <div className="nav__item"><a className="nav__link" href="#how">How it works</a></div>
            <div className="nav__item"><a className="nav__link" href="#prices">Prices</a></div>
            <div className="nav__item"><a className="nav__link" href="#faq">Questions</a></div>
          </nav>
          <a className="nav__logo" href="#top"><img src="/logo.svg" alt="sugme" width="115" height="28" /></a>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#book">{MAIN_ACTION}</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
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
                <h1 id="hero-h">Marketing for clinics and local trades</h1>
                <p className="hero__lead">
                  For clinics, law firms and home services: your website, an AI assistant that answers at night and on weekends, your CRM and your ads, run as one system. Launch from $1,900, live in about four weeks.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#book">{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#prices">See prices</a>
                </div>
              </div>
              <div className="hero__media hero__media--ui span-6 start-7" role="img" aria-label="A clinic's AI assistant books a cleaning for Saturday at 10:30, late on a Friday night">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={css({ '--fit-max': '400px', '--ax': 'max(24px, 50% - 200px)', '--ay': '128px', '--ay-sm': '24px' })}>
                    <div className="ui ui-panel ui-chat" data-ui="chat" data-ui-still="">
                      <div className="ui-head">
                        <span className="ui-agent" aria-hidden="true"></span>
                        <div className="ui-title">Front desk</div>
                        <span className="ui-chat__online">Online</span>
                        <span className="ui-spacer"></span>
                      </div>
                      <div className="ui-chat__body">
                        <div className="ui-chat__day">Friday, 23:14</div>
                        <div className="ui-msg ui-msg--me" data-chat-q><span className="ui-msg__text">Do you have anything on Saturday morning for a cleaning?</span></div>
                        <div className="ui-msg ui-msg--bot" data-chat-a>
                          <span className="ui-agent ui-msg__av" aria-hidden="true"></span>
                          <span className="ui-msg__col">
                            <span className="ui-chat__answer">Yes, <b>Saturday at 10:30</b> is free. I can book it under your name now.</span>
                            <span className="ui-chat__srcs">
                              <span className="ui-chat__src"><svg className="ui-icon" viewBox="0 0 16 16"><path d="M2.5 3.5h11v10h-11zM2.5 6.5h11M5.5 2v3M10.5 2v3" /></svg>Booking calendar</span>
                              <span className="ui-chat__src"><svg className="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z" /><path d="M9 2.5v3h3" /></svg>Price list</span>
                            </span>
                          </span>
                        </div>
                        <div className="ui-msg ui-msg--me"><span className="ui-msg__text">Yes please, book it.</span></div>
                      </div>
                      <div className="ui-chat__input">
                        <span className="ui-chat__ph">Write a message</span>
                        <span className="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ly-float">
                  <div className="ly-float__row"><span>Booked</span><span>23:15</span></div>
                  <div className="ly-float__title">Cleaning, Saturday 10:30</div>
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
                <h2 id="services-h">Services and prices</h2>
                <p>Take one service or all of them. Apps from $6,000.</p>
              </div>
              <ul className="rows">
                {services.map(([name, line, value]) => (
                  <li key={name}>
                    <span className="rows__name">{name}</span>
                    <span className="rows__value">{value}</span>
                    <p>{line}</p>
                  </li>
                ))}
              </ul>
              <p className="services__more"><a className="link" href="#prices">See the packages</a></p>
            </div>
            <div className="frame frame--split frame--tools span-6 start-7">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={{ __html: toolsDiagram }} />
              </div>
            </div>
          </div>
        </section>

        {/* HOW: pinned-chapters (the dealt moment) on the inverse ground (the dealt dark band) */}
        <section className="section ground-inverse" id="how" style={css({ '--h': 2, '--hm': 2 })} data-moment="pinned-chapters" aria-labelledby="how-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="how-h">How an enquiry becomes a booking</h2>
              <ol className="mo-pc__steps">
                <li className="mo-pc__step">
                  <h3>Google and Meta ads</h3>
                  <p>Google, Meta and your Maps listing send people to one place: your site or a chat window.</p>
                  <figure className="mo-pc__visual mo-pc__visual--ui ground-base" role="img" aria-label="New enquiries arrive from Google Ads, Instagram and a missed call">
                    <div className="stage stage--fade-b">
                      <div className="at-rise fit" style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '48px' })}>
                        <div className="ui ui-notify" data-ui="notify" data-ui-still="">
                          <ul className="ui-notify__list" data-notify-list>
                            <li className="ui-note"><span className="ui-note__ico"><img src="/assets/icons/google-ads.svg" alt="" width="16" height="16" /></span><span className="ui-note__text"><span className="ui-note__title">New enquiry from Google Ads<time>now</time></span><span className="ui-note__body">Teeth whitening, asks for a price</span></span></li>
                            <li className="ui-note"><span className="ui-note__ico"><img src="/assets/icons/instagram-icon.svg" alt="" width="16" height="16" /></span><span className="ui-note__text"><span className="ui-note__title">Instagram message<time>4m</time></span><span className="ui-note__body">Asks if you work on Saturdays</span></span></li>
                            <li className="ui-note"><span className="ui-note__ico"><svg className="ui-icon" viewBox="0 0 16 16"><path d="M5 2.5 3 4.5c0 4.5 4 8.5 8.5 8.5l2-2-2.5-2-1.5 1.5c-1.5-.5-3-2-3.5-3.5L7.5 5.5z" /></svg></span><span className="ui-note__text"><span className="ui-note__title">Missed call at 19:42<time>12m</time></span><span className="ui-note__body">A text went out with the booking link</span></span></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>An AI assistant on WhatsApp</h3>
                  <p>The assistant answers from your prices and FAQ, then puts the visit in your calendar. Hard cases go to a person.</p>
                  <figure className="mo-pc__visual mo-pc__visual--ui ground-base" role="img" aria-label="On WhatsApp, the assistant offers a plumber's visit tomorrow between 8 and 10">
                    <div className="stage stage--fade-b">
                      <div className="at-rise fit" style={css({ '--fit-max': '400px', '--ax': 'max(24px, 50% - 200px)', '--ay': '40px' })}>
                        <div className="ui ui-panel ui-chat" data-ui="chat" data-ui-still="">
                          <div className="ui-head">
                            <span className="ui-note__ico" aria-hidden="true"><img src="/assets/icons/whatsapp-icon.svg" alt="" width="16" height="16" /></span>
                            <div className="ui-title">Plumbing, WhatsApp</div>
                            <span className="ui-chat__online">Online</span>
                            <span className="ui-spacer"></span>
                          </div>
                          <div className="ui-chat__body">
                            <div className="ui-msg ui-msg--me"><span className="ui-msg__text">The boiler stopped. Can someone come tomorrow?</span></div>
                            <div className="ui-msg ui-msg--bot">
                              <span className="ui-agent ui-msg__av" aria-hidden="true"></span>
                              <span className="ui-msg__col"><span className="ui-chat__answer">Yes. A technician can come <b>tomorrow between 8 and 10</b>. What is the address?</span></span>
                            </div>
                          </div>
                          <div className="ui-chat__input"><span className="ui-chat__ph">Write a message</span></div>
                        </div>
                      </div>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Follow-up in the CRM</h3>
                  <p>The CRM sends confirmations, reminders and review requests on time, and every lead has an owner.</p>
                  <figure className="mo-pc__visual mo-pc__visual--ui ground-base" role="img" aria-label="A follow-up list for a new patient, two of five steps done">
                    <div className="stage">
                      <div className="at-rise fit" style={css({ '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': '40px' })}>
                        <div className="ui ui-panel ui-checks" data-ui="checklist" data-ui-still="">
                          <div className="ui-checks__head"><div className="ui-title">New patient follow-up</div><span className="ui-spacer"></span><div className="ui-meta" data-checks-count>2 of 5</div></div>
                          <div className="ui-checks__bar"><i data-checks-bar style={css({ '--k': 0.4 })}></i></div>
                          <ul className="ui-checks__list">
                            <li className="ui-check is-done"><span className="ui-check__box"><Tick /></span><span className="ui-check__label">Visit booked, Saturday 10:30</span></li>
                            <li className="ui-check is-done"><span className="ui-check__box"><Tick /></span><span className="ui-check__label">Confirmation sent by text</span></li>
                            <li className="ui-check"><span className="ui-check__box"><Tick /></span><span className="ui-check__label">Reminder a day before</span></li>
                            <li className="ui-check"><span className="ui-check__box"><Tick /></span><span className="ui-check__label">Review request after the visit</span></li>
                            <li className="ui-check"><span className="ui-check__box"><Tick /></span><span className="ui-check__label">Recall in six months</span></li>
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

        {/* PRICES: pricing-three, fixed prices, no switch */}
        <section className="section" id="prices" style={css({ '--hm': 2 })} aria-labelledby="prices-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="prices-h">Prices. <span className="muted">The same figures in euros for Europe.</span></h2>
            </div>
            <div className="grid plans">
              {plans.map((p) => (
                <article key={p.name} className={`card card--plan span-4${p.featured ? ' is-featured' : ''}`}>
                  <h3>{p.name}</h3>
                  <p className="plan__who">{p.featured ? <><span className="badge">Recommended</span>{' '}</> : null}{p.who}</p>
                  <ul className="plan__tools" aria-label="Tools included">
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
              <h2 id="faq-h">Questions</h2>
              <p>What owners ask before the first call. Anything else, send it with the form below.</p>
              <div className="faq__visual" role="img" aria-label="The assistant hands a refund question to a person on the team">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '32px' })}>
                    <div className="ui ui-notify" data-ui="notify" data-ui-still="">
                      <ul className="ui-notify__list" data-notify-list>
                        <li className="ui-note"><span className="ui-agent ui-note__av" aria-hidden="true"></span><span className="ui-note__text"><span className="ui-note__title">Assistant handed you a chat<time>now</time></span><span className="ui-note__body">A patient asks about a refund</span></span><span className="ui-btn ui-btn--sm ui-note__btn">Open</span></li>
                        <li className="ui-note"><span className="ui-note__ico"><svg className="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4" /></svg></span><span className="ui-note__text"><span className="ui-note__title">Visit booked by the assistant<time>9m</time></span><span className="ui-note__body">Cleaning, Saturday 10:30</span></span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="faq span-6 start-7">
              {faq.map(([q, a]) => (
                <div className="faq__item" key={q}><h3>{q}</h3><p>{a}</p></div>
              ))}
            </div>
          </div>
        </section>

        {/* BOOK: booking-form. No form service yet: the mailto on .example stands in. */}
        <section className="section" id="book" style={css({ '--hm': 2 })} aria-labelledby="book-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="book-h">{MAIN_ACTION}</h2>
              <p>Thirty minutes on a video call. We go through your website, your ads and how fast you answer enquiries, and you keep the notes.</p>
              <ul className="checks book__next">
                <li>A short written audit after the call</li>
                <li>A fixed quote if you want us to build it</li>
                <li>No charge for the call</li>
              </ul>
              <div className="faq__visual book__visual" role="img" aria-label="A growth call on Google Meet is confirmed for Tuesday at 16:00">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '32px' })}>
                    <div className="ui ui-notify" data-ui="notify" data-ui-still="">
                      <ul className="ui-notify__list" data-notify-list>
                        <li className="ui-note"><span className="ui-note__ico"><img src="/assets/icons/google-meet.svg" alt="" width="16" height="16" /></span><span className="ui-note__text"><span className="ui-note__title">Growth call confirmed<time>now</time></span><span className="ui-note__body">Tuesday 16:00 your time, Google Meet</span></span></li>
                        <li className="ui-note"><span className="ui-note__ico"><img src="/assets/icons/zoom-icon.svg" alt="" width="16" height="16" /></span><span className="ui-note__text"><span className="ui-note__title">Prefer Zoom?<time>1m</time></span><span className="ui-note__body">Reply to the confirmation and we switch</span></span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="book__panel span-6 start-7">
              <form className="form" action="mailto:hello@sugme.example" method="post" encType="text/plain" data-endpoint="" data-sent="Your growth call request is in. We reply within one business day." noValidate>
                <div className="field"><label htmlFor="f-name">Name</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Write your name.</p></div>
                <div className="field"><label htmlFor="f-email">Work email</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@clinic.com.</p></div>
                <div className="field"><label htmlFor="f-site">Business website</label>
                  <input id="f-site" name="website" type="text" autoComplete="url" aria-describedby="f-site-err" />
                  <p className="field__error" id="f-site-err" hidden>Write your website address.</p></div>
                <div className="field"><label htmlFor="f-type">Type of business</label>
                  <input id="f-type" name="business" type="text" autoComplete="organization-title" required aria-describedby="f-type-err" />
                  <p className="field__error" id="f-type-err" hidden>Write what your business does, like dental clinic.</p></div>
                <div className="field field--full"><label htmlFor="f-need">What should change first</label>
                  <input id="f-need" name="need" type="text" autoComplete="off" aria-describedby="f-need-err" />
                  <p className="field__error" id="f-need-err" hidden>Write one thing you want to fix.</p></div>
                <div className="btn-row"><button className="btn btn--primary" type="submit">{MAIN_ACTION}</button></div>
                <p className="form__status" role="status" data-form-status></p>
                <p className="t-small muted">We reply within one business day.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">One system for every new client</h2>
              <p>Website, assistant, CRM and ads from one team. Launch from $1,900.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#book">{MAIN_ACTION}<Arrow /></a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top"><img src="/logo.svg" alt="sugme" width="115" height="28" /></a>
                <p className="footer__lede">Marketing systems for local firms.</p>
              </div>
              <div className="span-2 footer__col"><h3>Services</h3><ul><li><a href="#services">Websites</a></li><li><a href="#services">AI assistants</a></li><li><a href="#services">CRM and ads</a></li></ul></div>
              <div className="span-2 footer__col"><h3>How it works</h3><ul><li><a href="#how">From enquiry to booking</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Prices</h3><ul><li><a href="#prices">Launch</a></li><li><a href="#prices">Growth</a></li><li><a href="#prices">Scale</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Questions</h3><ul><li><a href="#faq">Answers</a></li><li><a href="#book">Contact</a></li></ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 sugme. Product names and logos are trademarks of their owners.</span>
              <div className="socials"></div>
            </div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href="#book">{MAIN_ACTION}</a>
      </nav>
    </>
  );
}
