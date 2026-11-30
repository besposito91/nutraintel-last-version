import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n.jsx';

const STORAGE_KEY = 'nutraintel-cookie-consent-v1';

const copy = {
  it: {
    title: 'La tua privacy su NutraIntel',
    description: 'Utilizziamo cookie necessari per il funzionamento del sito. Con il tuo consenso possiamo usare anche cookie analitici e di marketing. Questi testi sono provvisori e potranno essere sostituiti con quelli definitivi.',
    customize: 'Scegli i cookie',
    reject: 'Rifiuta non necessari',
    accept: 'Accetta tutti',
    preferencesTitle: 'Scegli le tue preferenze',
    preferencesDescription: 'Puoi decidere quali categorie autorizzare. I cookie necessari restano sempre attivi perché servono al corretto funzionamento della landing.',
    necessary: 'Necessari',
    necessaryDescription: 'Consentono le funzioni essenziali e la memorizzazione della tua scelta.',
    analytics: 'Analitici',
    analyticsDescription: 'Ci aiutano a capire, in forma aggregata, come viene utilizzata la landing.',
    marketing: 'Marketing',
    marketingDescription: 'Permettono di misurare campagne e mostrare comunicazioni più pertinenti.',
    alwaysActive: 'Sempre attivi',
    back: 'Indietro',
    save: 'Salva preferenze',
  },
  en: {
    title: 'Your privacy on NutraIntel',
    description: 'We use cookies required for the website to work. With your consent, we may also use analytics and marketing cookies. This is placeholder copy and can be replaced with the final legal text.',
    customize: 'Choose cookies',
    reject: 'Reject optional cookies',
    accept: 'Accept all',
    preferencesTitle: 'Choose your preferences',
    preferencesDescription: 'Choose which categories you want to allow. Necessary cookies remain active because the landing page needs them to work correctly.',
    necessary: 'Necessary',
    necessaryDescription: 'They enable essential features and remember your selection.',
    analytics: 'Analytics',
    analyticsDescription: 'They help us understand, in aggregate, how the landing page is used.',
    marketing: 'Marketing',
    marketingDescription: 'They help measure campaigns and show more relevant communications.',
    alwaysActive: 'Always active',
    back: 'Back',
    save: 'Save preferences',
  },
  de: {
    title: 'Deine Privatsphäre bei NutraIntel',
    description: 'Wir verwenden notwendige Cookies für den Betrieb der Website. Mit deiner Zustimmung können wir auch Analyse- und Marketing-Cookies verwenden. Dieser Text ist vorläufig und kann später ersetzt werden.',
    customize: 'Cookies auswählen',
    reject: 'Optionale ablehnen',
    accept: 'Alle akzeptieren',
    preferencesTitle: 'Einstellungen auswählen',
    preferencesDescription: 'Du entscheidest, welche Kategorien erlaubt sind. Notwendige Cookies bleiben aktiv, da sie für den Betrieb der Landingpage erforderlich sind.',
    necessary: 'Notwendig',
    necessaryDescription: 'Sie ermöglichen wesentliche Funktionen und speichern deine Auswahl.',
    analytics: 'Analyse',
    analyticsDescription: 'Sie helfen uns, die Nutzung der Landingpage in aggregierter Form zu verstehen.',
    marketing: 'Marketing',
    marketingDescription: 'Sie helfen bei der Kampagnenmessung und relevanteren Mitteilungen.',
    alwaysActive: 'Immer aktiv',
    back: 'Zurück',
    save: 'Einstellungen speichern',
  },
};

export default function CookieConsent() {
  const { language } = useLanguage();
  const text = copy[language] || copy.it;
  const panelRef = useRef(null);
  const closeTimerRef = useRef(0);
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [preferences, setPreferences] = useState({ analytics: false, marketing: false });

  useEffect(() => {
    let consent = null;
    try {
      consent = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      consent = null;
    }

    if (!consent || consent.version !== 1) {
      setOpen(true);
      const frame = window.requestAnimationFrame(() => setEntered(true));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('cookie-consent-open');
    panelRef.current?.focus({ preventScroll: true });
    return () => document.documentElement.classList.remove('cookie-consent-open');
  }, [open, customizing]);

  useEffect(() => () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }, []);

  const storeConsent = (nextPreferences, choice) => {
    const value = {
      version: 1,
      necessary: true,
      analytics: nextPreferences.analytics,
      marketing: nextPreferences.marketing,
      choice,
      updatedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // La landing resta utilizzabile anche se il browser blocca lo storage.
    }
    window.dispatchEvent(new CustomEvent('nutraintel:cookie-consent', { detail: value }));
    setEntered(false);
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 320);
  };

  if (!open) return null;

  return (
    <div className={`cookie-consent-layer${entered ? ' is-visible' : ''}`}>
      <section
        className="cookie-consent-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-consent-title"
        tabIndex="-1"
      >
        {!customizing ? (
          <>
            <div className="cookie-consent-copy">
              <span className="cookie-consent-kicker">Cookie</span>
              <h2 id="cookie-consent-title">{text.title}</h2>
              <p>{text.description}</p>
            </div>
            <div className="cookie-consent-actions">
              <button type="button" className="cookie-button cookie-button-secondary" onClick={() => setCustomizing(true)}>{text.customize}</button>
              <button type="button" className="cookie-button cookie-button-reject" onClick={() => storeConsent({ analytics: false, marketing: false }, 'necessary')}>{text.reject}</button>
              <button type="button" className="cookie-button cookie-button-accept" onClick={() => storeConsent({ analytics: true, marketing: true }, 'all')}>{text.accept}</button>
            </div>
          </>
        ) : (
          <div className="cookie-preferences-view">
            <div className="cookie-consent-copy">
              <span className="cookie-consent-kicker">Cookie</span>
              <h2 id="cookie-consent-title">{text.preferencesTitle}</h2>
              <p>{text.preferencesDescription}</p>
            </div>
            <div className="cookie-preferences-list">
              <div className="cookie-preference-row is-required">
                <div><strong>{text.necessary}</strong><p>{text.necessaryDescription}</p></div>
                <span className="cookie-required-label">{text.alwaysActive}</span>
              </div>
              <label className="cookie-preference-row">
                <div><strong>{text.analytics}</strong><p>{text.analyticsDescription}</p></div>
                <input type="checkbox" checked={preferences.analytics} onChange={(event) => setPreferences((current) => ({ ...current, analytics: event.target.checked }))} />
                <span className="cookie-toggle" aria-hidden="true" />
              </label>
              <label className="cookie-preference-row">
                <div><strong>{text.marketing}</strong><p>{text.marketingDescription}</p></div>
                <input type="checkbox" checked={preferences.marketing} onChange={(event) => setPreferences((current) => ({ ...current, marketing: event.target.checked }))} />
                <span className="cookie-toggle" aria-hidden="true" />
              </label>
            </div>
            <div className="cookie-consent-actions cookie-preferences-actions">
              <button type="button" className="cookie-button cookie-button-secondary" onClick={() => setCustomizing(false)}>{text.back}</button>
              <button type="button" className="cookie-button cookie-button-accept" onClick={() => storeConsent(preferences, 'custom')}>{text.save}</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
