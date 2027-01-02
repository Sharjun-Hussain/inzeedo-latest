"use client";
import { useEffect, useState } from "react";

const LABELS = [
  ["en", "English", "EN"],
  ["ta", "தமிழ்", "தமிழ்"],
  ["si", "සිංහල", "සිංහල"],
];
const NOTES = {
  ta: "தானியங்கி மொழிபெயர்ப்பு. சரியான எண்களுக்கு ஆங்கிலப் பதிப்பைப் பார்க்கவும்.",
  si: "ස්වයංක්‍රීය පරිවර්තනයකි. නිවැරදි අංක සඳහා ඉංග්‍රීසි පිටපත බලන්න.",
};
const EVENT = "inzeedo-blog-lang";
const SCRIPT_ID = "inzeedo-gt-script";

function readCookieLang() {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/(ta|si)(?:;|$)/);
  return m ? m[1] : "en";
}

function setGoogTrans(code) {
  const host = location.hostname, parts = host.split(".");
  const domains = ["", host];
  if (parts.length >= 2) domains.push(`.${parts.slice(-2).join(".")}`);
  if (code === "en") {
    for (const d of domains) {
      document.cookie = `googtrans=; path=/; max-age=0${d ? `; domain=${d}` : ""}`;
    }
    return;
  }
  const value = `/en/${code}`;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  if (host.includes(".")) {
    document.cookie = `googtrans=${value}; path=/; domain=.${parts.slice(-2).join(".")}; SameSite=Lax`;
  }
}

function applyCombo(code, tries = 0) {
  const sel = document.querySelector("select.goog-te-combo");
  if (sel) {
    if (sel.value !== code) {
      sel.value = code;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return true;
  }
  if (tries > 40) return false;
  setTimeout(() => applyCombo(code, tries + 1), 150);
  return null;
}

function ensureTranslateScript(onReady, onError) {
  if (window.google?.translate?.TranslateElement && document.querySelector("select.goog-te-combo")) {
    onReady();
    return;
  }
  window.__inzeedoGtInit = () => {
    try {
      const mount = document.getElementById("gt-mount");
      if (mount && !mount.hasChildNodes()) {
        new window.google.translate.TranslateElement(
          { pageLanguage: "en", includedLanguages: "en,ta,si", autoDisplay: false },
          "gt-mount",
        );
      }
      onReady();
    } catch {
      onError();
    }
  };
  const existing = document.getElementById(SCRIPT_ID);
  if (existing) {
    if (window.google?.translate?.TranslateElement) window.__inzeedoGtInit();
    else existing.addEventListener("load", () => window.__inzeedoGtInit?.(), { once: true });
    return;
  }
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.src = "https://translate.google.com/translate_a/element.js?cb=__inzeedoGtInit";
  s.async = true;
  s.onerror = onError;
  document.head.appendChild(s);
}

function broadcast(detail) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail }));
}

export default function TranslateBar({ place = "hero" }) {
  const [state, setState] = useState({ lang: "en", active: false, busy: false, err: false });

  useEffect(() => {
    const onSync = (e) => setState(e.detail);
    window.addEventListener(EVENT, onSync);

    const cookieLang = readCookieLang();
    if (cookieLang !== "en") {
      if (place === "hero") {
        broadcast({ lang: cookieLang, active: true, busy: true, err: false });
        ensureTranslateScript(
          () => {
            applyCombo(cookieLang);
            broadcast({ lang: cookieLang, active: true, busy: false, err: false });
          },
          () => broadcast({ lang: "en", active: false, busy: false, err: true }),
        );
      } else {
        setState({ lang: cookieLang, active: true, busy: false, err: false });
      }
    }

    return () => window.removeEventListener(EVENT, onSync);
  }, [place]);

  function pick(code) {
    if (code === state.lang && !state.err) return;

    if (code === "en") {
      setGoogTrans("en");
      if (state.active) {
        location.reload();
      } else {
        broadcast({ lang: "en", active: false, busy: false, err: false });
      }
      return;
    }

    setGoogTrans(code);
    broadcast({ lang: code, active: true, busy: true, err: false });
    ensureTranslateScript(
      () => {
        applyCombo(code);
        broadcast({ lang: code, active: true, busy: false, err: false });
      },
      () => {
        setGoogTrans("en");
        broadcast({ lang: "en", active: false, busy: false, err: true });
      },
    );
  }

  return (
    <div className={`lang-wrap lang-${place} notranslate`} translate="no">
      <div className="lang-switch" role="group" aria-label="Translate this article">
        {LABELS.map(([code, full, short]) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={state.lang === code}
            title={code === "en" ? "Read in English" : `Translate to ${full}`}
            onClick={() => pick(code)}
          >
            {place === "rail" ? short : full}
          </button>
        ))}
      </div>
      {place === "hero" && state.busy && <p className="lang-note" role="status">Translating...</p>}
      {place === "hero" && !state.busy && state.active && NOTES[state.lang] && (
        <p className="lang-note" lang={state.lang} role="status">{NOTES[state.lang]}</p>
      )}
      {place === "hero" && state.err && (
        <p className="lang-note" role="status">Translation could not load right now. Try your browser translate option.</p>
      )}
      {place === "hero" && <div id="gt-mount" className="gt-mount" aria-hidden="true" />}
    </div>
  );
}
