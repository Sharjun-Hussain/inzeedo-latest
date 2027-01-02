import Image from "next/image";
import OneSystem from "@/components/OneSystem";
import Header from "@/components/Header";
import World from "@/components/World";
import Motion from "@/components/Motion";
import { StarPattern, Building } from "@/components/Drawings";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Person from "@/components/Person";
import { SITE, SERVICES, WORK, PRODUCTS, STEPS, TEAM, CODESK, ask, shot } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name, url: SITE.url, description: SITE.description,
      logo: `${SITE.url}/brand/logo-square.png`, image: `${SITE.url}/opengraph-image`,
      email: SITE.email, telephone: SITE.tel,
      address: { "@type": "PostalAddress", streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, addressCountry: "LK" },
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:30", closes: "18:30" },
      areaServed: "Sri Lanka", sameAs: SITE.social.map((s) => s[1]),
      founder: TEAM.filter((p) => p.job).map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.job })),
      makesOffer: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.text } })),
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#organization` }, inLanguage: "en" },
  ],
};

// Real size of each enlarged close-up in public/app.
const DETAIL = { pos: [698, 346], customers: [740, 330], profit: [842, 385] };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#main">Skip to content</a>
      <World />
      <Header />
      <Motion />
      <main id="main">
        <section className="hero" id="top" data-stage="hero">
          <div className="pin over">
            <div className="hero-copy">
              <h1><span className="line"><span>We build software </span></span><span className="line"><span>that runs businesses.</span></span></h1>
              <p>Inzeedo is a software company in Sri Lanka. We design, build and look after the systems that businesses depend on every day.</p>
              <div className="row"><a className="btn" href="#contact">Start a project</a><a className="link" href="#work">See our work</a></div>
            </div>
          </div>
        </section>

        <section className="about" data-stage="about" aria-label="About Inzeedo">
          <p>Most software companies disappear after payment. We do the opposite. From Sainthamaruthu, we build POS, ERP, LMS and custom systems for Sri Lankan teams, train your staff in Tamil, Sinhala or English, and stay on WhatsApp when you need help.</p>
        </section>

        <section id="services" className="services swap" data-stage="services" data-swap aria-labelledby="services-h">
          <div className="pin over">
            <h2 id="services-h" className="kicker">What we do</h2>
            <div className="svc-list" data-set>
              {SERVICES.map((s) => (
                <article key={s.id}>
                  <h3>{s.name.split(" ").map((w, i) => <span className="mask" key={i}><span>{w} </span></span>)}</h3>
                  <div className="svc-art"><Image src={`/services/${s.id}.webp`} alt="" fill sizes="(max-aspect-ratio: 19/20) min(92vw, 560px), 46vw" /></div>
                  <p>{s.text}</p>
                  <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p className="svc-more"><a className="link" href={s.href}>More about {s.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</a></p>
                </article>
              ))}
            </div>
            <div className="ticks" aria-hidden="true">{SERVICES.map((s, i) => <i key={s.id} style={{ "--k": i }} />)}</div>
          </div>
        </section>

        <section id="work" className="work swap" data-stage="work" data-swap aria-labelledby="work-h">
          <div className="pin over">
            <h2 id="work-h" className="kicker">Software people use every day</h2>
            <div className="case-list" data-set>
              {WORK.map((w) => (
                <article key={w.id}>
                  <Image className="flat" src={`${shot(w.id)}.webp`} alt={`${w.name} website home page`} width={1600} height={1000} sizes="100vw" />
                  <h3>{w.name}</h3>
                  <p><strong>{w.kind}.</strong> {w.text}</p>
                  <div className="row"><a className="btn" href={w.href}>Read the project</a><a className="link" href={w.url} target="_blank" rel="noopener">Visit {w.url.replace("https://", "")}</a></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="codesk swap" data-stage="codesk" data-swap aria-labelledby="products-h">
          <div className="pin over">
            <div className="codesk-text">
              <h2 id="products-h"><Image src="/brand/codesk.webp" alt="" width={320} height={203} />CoDesk</h2>
              <p>Billing, stock, customers and accounts in one ERP system, for shops and distributors that have outgrown separate tools.</p>
              <ul className="codesk-caps" data-set>
                {CODESK.map(([id, n, t]) => <li key={id}><h3>{n}</h3><p>{t}</p></li>)}
              </ul>
              <div className="row"><a className="btn" href="/codesk">Explore CoDesk</a><a className="link" href={ask("Hello Inzeedo, I would like a CoDesk demo.")}>Ask for a demo</a></div>
            </div>
            <div className="deck-wrap">
              <div className="deck" data-set>
                {CODESK.map(([id, , , alt]) => (
                  <figure key={id}>
                    <div className="win"><i /><Image src={`/app/${id}.webp`} alt={alt} width={1600} height={746} sizes="(min-width: 900px) 64vw, 200vw" /></div>
                    <Image className="detail" src={`/app/${id}-detail.webp`} alt="" width={DETAIL[id][0]} height={DETAIL[id][1]} sizes="(min-width: 900px) 28vw, 84vw" />
                  </figure>
                ))}
              </div>
              <small>Real CoDesk screens with sample data</small>
            </div>
          </div>
        </section>

        <section className="more" data-stage="products" aria-labelledby="more-h">
          <OneSystem />
          <h2 id="more-h" className="big">Also ours</h2>
          <div className="bento">
            {PRODUCTS.map((p) => (
              <article key={p.id} className={`b-${p.id}`} data-tilt>
                <div className="b-in">
                  <div className="b-art" aria-hidden="true">
                    {p.id === "pos" ? <div className="win"><i /><Image src="/app/pos.webp" alt="" width={1600} height={746} sizes="(min-width: 900px) 60vw, 200vw" /></div> : p.id === "mosque" ? <StarPattern /> : <Building />}
                  </div>
                  <div className="b-text">
                    <span className="tag">{p.tag}</span><h3>{p.name}</h3><p>{p.text}</p>
                    <a className="link" href={p.href}>{p.tag === "Available" ? "See how it works" : "See what is coming"}<span className="sr">: {p.name}</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="steps swap" data-stage="steps" data-swap aria-labelledby="steps-h">
          <div className="pin over">
            <h2 id="steps-h" className="kicker">How a project comes together</h2>
            <ol data-set>{STEPS.map(([n, t]) => <li key={n}><h3><span className="mask"><span>{n}</span></span></h3><p>{t}</p></li>)}</ol>
            <div className="bar" aria-hidden="true"><i /></div>
          </div>
        </section>

        <section id="team" className="team" data-stage="team" aria-labelledby="team-h">
          <div className="pin over">
            <h2 id="team-h">Three founders,{" "}<br />one team</h2>
            <ul className="people">
              {TEAM.map((p) => <li key={p.id} data-tilt className={`t-${p.id}`}><Person p={p} as="h3" sizes="(min-width: 900px) 18vw, 86vw" /></li>)}
            </ul>
          </div>
        </section>

        <section id="contact" className="contact" data-stage="contact" aria-labelledby="contact-h">
          <div className="over">
            <ContactForm />
            <address>
              <p><span>Message</span><a href={SITE.whatsapp}>WhatsApp</a></p>
              <p><span>Call</span><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></p>
              <p><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <p><span>Visit, {SITE.hours}</span>{SITE.address.street}, {SITE.address.city}, {SITE.address.region}, Sri Lanka</p>
            </address>
            <Footer cta={false} />
          </div>
        </section>
      </main>
    </>
  );
}
