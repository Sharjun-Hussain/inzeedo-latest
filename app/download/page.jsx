import Shell from "@/components/Shell";
import Apps from "@/components/Apps";
import { SITE, ask, meta } from "@/lib/site";
import { DOWNLOAD as D } from "@/lib/pages";

export const metadata = meta({ title: "Download CoDesk POS for Windows PC", desc: "Get the CoDesk POS and sales app for your Windows 10 or 11 PC. It bills offline and syncs later. The CoDesk app for Android is on Google Play.", path: "/download" });

export default function Download() {
  const link = ask("Hello Inzeedo, please send me the CoDesk Windows app.");
  const ld = [{ "@type": "SoftwareApplication", name: "CoDesk for Windows", applicationCategory: "BusinessApplication", operatingSystem: "Windows 10, Windows 11", softwareVersion: D.version, url: `${SITE.url}/download`, ...(D.url && { downloadUrl: D.url }) }];
  return (
    <Shell object="laptop" tone="violet" trail={[["Download", "/download"]]} ld={ld}>
      <section className="p-hero">
        <div className="p-copy">
          <h1>CoDesk for your Windows PC</h1>
          <p>The billing and sales app for your counter. It opens like any other program and keeps working offline.</p>
          <div className="row">
            {D.url ? <a className="btn" href={D.url} download>Download for Windows</a> : <a className="btn" href={link}>Get the Windows app</a>}
            <a className="link" href={D.play} target="_blank" rel="noopener">Android app on Google Play</a>
          </div>
          <p className="under-btn">{D.url ? "" : "We send the installer on WhatsApp and help you set it up. "}Version {D.version}, {D.size}</p>
        </div>
      </section>
      <section className="list kit" aria-labelledby="s-h">
        <h2 id="s-h">Start selling in four steps</h2>
        <ul>
          <li><h3>Get the installer</h3><p>{D.url ? "Press the download button on the computer you will bill from." : "Message us on WhatsApp from any phone, then open the link on the computer you will bill from."}</p></li>
          <li><h3>Run the setup</h3><p>Open the file called CoDesk Setup and follow the steps on the screen.</p></li>
          <li><h3>Sign in</h3><p>Use the account we create for your business.</p></li>
          <li><h3>Connect the printer</h3><p>Choose your receipt printer, print a test bill and start.</p></li>
        </ul>
      </section>
      <section className="facts" aria-labelledby="r-h">
        <h2 id="r-h">Before you install</h2>
        <dl>
          <div><dt>Windows</dt><dd>Windows 10 or 11, 64-bit</dd></div>
          <div><dt>Current version</dt><dd>{D.version}, {D.date}</dd></div>
          <div><dt>Installer size</dt><dd>{D.size}</dd></div>
          <div><dt>Printers</dt><dd>80 mm and 58 mm thermal receipt printers</dd></div>
          <div><dt>Account</dt><dd>You need a CoDesk account. <a href={ask("Hello Inzeedo, I would like a CoDesk account.")}>Ask for one</a></dd></div>
          <div><dt>Need help?</dt><dd>Call <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>, {SITE.hours}</dd></div>
        </dl>
      </section>
      <Apps ids={["codesk", "distributors", "emosque"]} title="And for your phone" />
    </Shell>
  );
}
