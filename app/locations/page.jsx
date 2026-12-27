import Shell from "@/components/Shell";
import { SITE, meta } from "@/lib/site";

export const metadata = meta({ title: "Software and POS Support in the Eastern Province", desc: "Inzeedo installs and supports POS, ERP and custom software on site in Kalmunai, Ampara, Batticaloa and Trincomalee, and remotely across Sri Lanka.", path: "/locations" });
const AREAS = [
  ["kalmunai", "Kalmunai area", "Our home. The office is in Sainthamaruthu, so we can usually visit quickly.", "Sainthamaruthu, Kalmunai, Maruthamunai, Karaitivu, Nintavur, Sammanthurai, Addalaichenai, Akkaraipattu"],
  ["ampara", "Ampara district", "Installation, printer setup and staff training at your shop.", "Ampara, Uhana, Damana, Inginiyagala, Dehiattakandiya, Padiyathalawa, Pottuvil"],
  ["batticaloa", "Batticaloa district", "On-site visits, with help by phone and WhatsApp in between.", "Batticaloa, Kattankudy, Eravur, Valaichchenai, Kaluwanchikudy, Arayampathy, Oddamavadi"],
  ["eastern-province", "Trincomalee district", "We plan visits ahead and set up what we can remotely first.", "Trincomalee and nearby towns"],
  ["sri-lanka", "The rest of Sri Lanka", "We set up remotely, train your team on a video call and agree a visit for larger projects.", "Colombo, Gampaha, Kandy, Kurunegala, Jaffna, Galle and every other district"],
  ["worldwide", "Outside Sri Lanka", "Websites, custom software and apps for clients abroad, in English.", "Remote work, wherever you are"],
];

export default function Locations() {
  return (
    <Shell tone="teal" trail={[["Where we work", "/locations"]]}>
      <section className="top-line"><h1>On site in the East, online everywhere else</h1><p>Our office is at {SITE.address.street}, {SITE.address.city}. From there we visit shops across the Eastern Province and support clients all over the island.</p></section>
      <ul className="areas">{AREAS.map(([id, n, t, towns]) => <li key={id} id={id}><h2>{n}</h2><div><p>{t}</p><small>{towns}</small></div></li>)}</ul>
    </Shell>
  );
}
