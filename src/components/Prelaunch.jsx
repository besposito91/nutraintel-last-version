import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n.jsx';

const MOBILE_FORM_QUERY = '(max-width: 720px)';

export default function Prelaunch() {
  const sectionRef = useRef(null);
  const [formReady, setFormReady] = useState(() => (
    typeof window === 'undefined' || !window.matchMedia(MOBILE_FORM_QUERY).matches
  ));
  const { t, language } = useLanguage();
  const titleParts = t('pre.title').match(/^(.*?)(,\s|\s–\s)([^,–]+)$/);
  const titleBefore = titleParts ? `${titleParts[1]}${titleParts[2].trim()}` : t('pre.title');
  const titleHighlight = titleParts?.[3] || '';
  const cardFocus = {
    it: 'Il tuo prossimo vantaggio competitivo inizia qui.',
    en: 'Do not wait',
    de: 'Warten Sie nicht',
  }[language] || '';
  const cardTitle = t('pre.cardTitle');
  const cardTitleRest = cardFocus && cardTitle.startsWith(cardFocus)
    ? cardTitle.slice(cardFocus.length)
    : cardTitle;

  useEffect(() => {
    if (formReady) return undefined;

    const section = sectionRef.current;
    const mobileQuery = window.matchMedia(MOBILE_FORM_QUERY);
    const revealForm = () => setFormReady(true);
    const handleFormIntent = (event) => {
      if (event.target.closest?.('a[href="#prelancio"]')) revealForm();
    };
    const handleViewportChange = (event) => {
      if (!event.matches) revealForm();
    };
    const observer = 'IntersectionObserver' in window && section
      ? new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) revealForm();
        }, { rootMargin: '1800px 0px', threshold: 0 })
      : null;

    observer?.observe(section);
    document.addEventListener('click', handleFormIntent, true);
    mobileQuery.addEventListener?.('change', handleViewportChange);
    if (window.location.hash === '#prelancio') revealForm();

    return () => {
      observer?.disconnect();
      document.removeEventListener('click', handleFormIntent, true);
      mobileQuery.removeEventListener?.('change', handleViewportChange);
    };
  }, [formReady]);

  useEffect(() => {
    if (!formReady) return undefined;

    const src = 'https://api.digitisuite.io/js/form_embed.js';
    if (document.querySelector(`script[src="${src}"]`)) return;

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    document.body.appendChild(script);
    return undefined;
  }, [formReady]);

  return (
    <section ref={sectionRef} className="pre" id="prelancio" aria-labelledby="pre-title" data-section="7">
      <div className="pre-head">
        <h2 id="pre-title" data-blur className="t-display">
          {titleBefore}
          {titleHighlight && <><br /><span className="highlight">{titleHighlight}</span></>}
        </h2>
      </div>
      <div className="pre-grid">
        <div className="pcard pcard-info" data-fade>
          
          <h3>{cardFocus && cardTitle.startsWith(cardFocus) && <strong>{cardFocus}</strong>}{cardTitleRest}</h3>
          <p>{t('pre.cardText')}</p>
          <ul className="pre-hooks">
            {t('pre.hooks').map(([focus, rest]) => <li key={focus}><strong>{focus}</strong> {rest}</li>)}
          </ul>
          
        </div>
        <div className="pcard pform pform-embed" data-fade>
          {formReady ? (
            <iframe
              className="digitisuite-form-embed"
              src="https://api.digitisuite.io/widget/form/feIEsg9uiZD6VjWi0cv4"
              loading="eager"
              style={{ width: '100%', height: '708px', border: 'none', borderRadius: '8px' }}
              id="inline-form-feIEsg9uiZD6VjWi0cv4"
              data-layout="{'id':'INLINE'}"
              data-form-name="Optin Landing NutraIntel"
              data-height="708"
              data-layout-iframe-id="inline-form-feIEsg9uiZD6VjWi0cv4"
              data-form-id="feIEsg9uiZD6VjWi0cv4"
              title="Optin Landing NutraIntel"
            />
          ) : (
            <div className="digitisuite-form-placeholder" role="status" aria-live="polite">
              <span className="digitisuite-form-spinner" aria-hidden="true" />
              <span>Caricamento modulo…</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
