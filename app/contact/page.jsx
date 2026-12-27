import Shell from "@/components/Shell";
import ContactForm from "@/components/ContactForm";
import { SITE, meta } from "@/lib/site";

export const metadata = meta({ title: "Contact Inzeedo in Sainthamaruthu, Sri Lanka", desc: "Tell us what you need built. Message Inzeedo on WhatsApp, call +94 78 570 6441, or visit our office in Sainthamaruthu.", path: "/contact" });

export default function Contact() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Inzeedo, ${SITE.address.street}, ${SITE.address.city}, Sri Lanka`)}`;
  return (
    <Shell tone="indigo" trail={[["Contact", "/contact"]]} cta={false}>
      <section className="contact solo" aria-labelledby="contact-h">
        <ContactForm as="h1" />
        <address>
          <p><span>Message</span><a href={SITE.whatsapp}>WhatsApp</a></p>
          <p><span>Call</span><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></p>
          <p><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p><span>Visit, {SITE.hours}</span><a href={map} target="_blank" rel="noopener">{SITE.address.street}, {SITE.address.city}</a></p>
        </address>
      </section>
    </Shell>
  );
}
