import { useRef } from 'react';
import { useLanguage } from '../i18n.jsx';


const images = ['./images/cutouts/patient-case-1.webp', './images/cutouts/patient-case-2.webp', './images/cutouts/patient-case-4.webp'];


export default function ProblemStory() {
  const ref = useRef(null);
  const { t } = useLanguage();
  const problems = t('challenge.cards').map((item, index) => ({ ...item, image: images[index] }));




  return (
    <>
    <section className="problems split-problems" id="problema" ref={ref} aria-labelledby="problem-title" data-section="1">
      <div className="mesh mesh-soft" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="grain" aria-hidden="true" />
      <header className="problems-head">
        <h2 id="problem-title" data-blur className="t-display">
          {t('challenge.titleBefore')}
          <strong className="highlight">{t('challenge.titleHighlight')}</strong>
          {t('challenge.titleAfter')}
        </h2>
      </header>
      <div className="problems-list">
        {problems.map((item) => (
          <article className="problem-card" key={item.title}>
            <div className="problem-card-image"><img src={item.image} alt={item.alt} loading="lazy" decoding="async" /></div>
            <div className="problem-card-body">
              <h3>
                {item.titleHighlight ? (
                  <>
                    {item.titleBefore}
                    <strong className="highlight">{item.titleHighlight}</strong>
                    {item.titleAfter}
                  </>
                ) : item.title}
              </h3>
              <p>
                {item.textBefore}
                <strong>{item.textEmphasis}</strong>
                  {item.textMiddle}
                  {item.textEmphasis2 && <strong>{item.textEmphasis2}</strong>}
                {item.textAfter}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section className="problems-answer-section" id="monitoraggio" aria-labelledby="answer-title" data-section="2">
      <div className="problems-answer" data-fade>
        <span>{t('challenge.answerKicker')}</span>
         <h3 id="answer-title">
           {t('challenge.answerTitleBefore')}
           <strong className="highlight">{t('challenge.answerTitleHighlight')}</strong>
           {t('challenge.answerTitleAfter')}
         </h3>
         <p>
           {t('challenge.answerTextBefore')}
           <strong>{t('challenge.answerTextEmphasis')}</strong>
           {t('challenge.answerTextAfter')}
         </p>
      </div>
    </section>
    </>
  );
}
