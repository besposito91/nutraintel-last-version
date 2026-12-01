import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../i18n.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const ref = useRef(null);
  const { t } = useLanguage();

  useLayoutEffect(() => {
    let mobileFrame = 0;
    let cleanupMobileListeners = () => {};
    const ctx = gsap.context(() => {
      const compactIntro = matchMedia('(max-width: 720px), (pointer: coarse)').matches;
      const timing = compactIntro ? {
        wordRight: .17, wordLeft: .21, tagIn: .27, wordLift: .39,
        wordOut: .45, tagOut: .40, storyIn: .49, sideIn: .55,
        pause: .77, storyOut: .87, end: .96,
      } : {
        wordRight: .39, wordLeft: .45, tagIn: .52, wordLift: .61,
        wordOut: .69, tagOut: .61, storyIn: .71, sideIn: .77,
        pause: .84, storyOut: .89, end: .97,
      };
      const hint = ref.current?.querySelector('.hero-hint');
      const mobileFill = ref.current?.querySelector('.hero-mobile-fill');
      const sticky = ref.current?.querySelector('.hero-sticky');
      const mobileFillScale = () => {
        if (!mobileFill) return 1;
        const width = sticky?.clientWidth || innerWidth;
        const height = sticky?.clientHeight || innerHeight;
        const diameter = mobileFill.offsetWidth || Math.max(width, height);
        // Lasciamo un'abbondanza generosa oltre la diagonale: le barre del
        // browser mobile possono cambiare l'altezza visibile durante lo scroll
        // e non devono mai far riaffiorare il fondo chiaro ai bordi.
        return Math.max((Math.hypot(width, height) / diameter) * 1.42, 1.35);
      };
      const intro = gsap.timeline({ delay: .15 })
        .fromTo('.hero-bg', { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'power2.out' });

      if (!compactIntro) {
        intro.fromTo(hint, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .8 }, 1.1);
      }

      if (compactIntro) {
        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const wordmark = ref.current?.querySelector('.hero-wm');
        const wordLeft = ref.current?.querySelector('.wm-l');
        const wordRight = ref.current?.querySelector('.wm-r');
        const tag = ref.current?.querySelector('.hero-tag');
        const story = ref.current?.querySelector('.hero-story');
        const storySide = ref.current?.querySelector('.hero-story-side');
        const clamp = gsap.utils.clamp;
        const mix = gsap.utils.interpolate;
        const smooth = (start, end, value) => {
          const amount = clamp(0, 1, (value - start) / (end - start));
          return amount * amount * (3 - 2 * amount);
        };
        let navigatingToTop = false;
        const handleNavigationStart = (event) => {
          navigatingToTop = Number(event.detail?.target) <= 2;
        };
        window.addEventListener('nutraintel:navigation-start', handleNavigationStart);

        gsap.set(mobileFill, { opacity: 0, force3D: true });
        mobileFill.style.transform = 'translate3d(-50%, -50%, 0) scale(.085)';
        gsap.set([wordmark, wordLeft, wordRight, tag, story, storySide], { force3D: true });
        gsap.set(wordmark, { yPercent: 0, scale: 1, opacity: 0, transformOrigin: '50% 50%' });
        gsap.set(wordLeft, { xPercent: -18, opacity: 0 });
        gsap.set(wordRight, { xPercent: 18, opacity: 0 });
        gsap.set(tag, { y: 24, opacity: 0 });
        gsap.set(story, { y: 20, scale: 1, opacity: 0, transformOrigin: '50% 50%' });
        gsap.set(storySide, { y: 18, opacity: 0 });
        gsap.set(hint, { y: 0, opacity: 1 });

        const set = {
          // Scriviamo l'intera trasformazione: su alcuni browser mobile il
          // quickSetter della sola scala perde il valore quando convive con
          // la traslazione percentuale, lasciando la bolla alla misura iniziale.
          fillScale: (scale) => {
            mobileFill.style.transform = `translate3d(-50%, -50%, 0) scale(${scale})`;
          },
          fillOpacity: gsap.quickSetter(mobileFill, 'opacity'),
          leftX: gsap.quickSetter(wordLeft, 'xPercent'),
          leftOpacity: gsap.quickSetter(wordLeft, 'opacity'),
          rightX: gsap.quickSetter(wordRight, 'xPercent'),
          rightOpacity: gsap.quickSetter(wordRight, 'opacity'),
          wordY: gsap.quickSetter(wordmark, 'yPercent'),
          wordScale: gsap.quickSetter(wordmark, 'scale'),
          wordOpacity: gsap.quickSetter(wordmark, 'opacity'),
          tagY: gsap.quickSetter(tag, 'y', 'px'),
          tagOpacity: gsap.quickSetter(tag, 'opacity'),
          storyY: gsap.quickSetter(story, 'y', 'px'),
          storyScale: gsap.quickSetter(story, 'scale'),
          storyOpacity: gsap.quickSetter(story, 'opacity'),
          sideY: gsap.quickSetter(storySide, 'y', 'px'),
          sideOpacity: gsap.quickSetter(storySide, 'opacity'),
          hintY: gsap.quickSetter(hint, 'y', 'px'),
          hintOpacity: gsap.quickSetter(hint, 'opacity'),
        };

        const renderMobile = (progress) => {
          const storyIn = smooth(.43, .58, progress);
          const sideIn = smooth(.50, .64, progress);
          const storyOut = smooth(.93, .995, progress);
          const hintOut = smooth(.01, .09, progress);
          const fillIn = smooth(.22, .32, progress);
          const fillGrow = smooth(.28, .50, progress);
          const fillShrink = smooth(.84, .975, progress);
          const fillFade = smooth(.975, 1, progress);
          const coverScale = mobileFillScale();
          const enteringScale = mix(.085, .34, fillIn);
          const expandedScale = mix(enteringScale, coverScale, fillGrow);

          // Replica sul solo layout mobile il finale desktop: il fondale torna
          // a essere una sfera centrale prima del passaggio alla frattura.
          // Il fondale narrativo separato resta disattivato, quindi attorno
          // alla sfera ricompare uniformemente il fondo chiaro della pagina.
          set.fillScale(mix(expandedScale, .18, fillShrink));
          set.fillOpacity(fillIn * (1 - fillFade));
          set.leftX(-18);
          set.leftOpacity(0);
          set.rightX(18);
          set.rightOpacity(0);
          set.wordY(0);
          set.wordScale(1);
          set.wordOpacity(0);
          set.tagY(24);
          set.tagOpacity(0);
          set.storyY(mix(28, 0, storyIn));
          set.storyScale(mix(1, .975, storyOut));
          set.storyOpacity(storyIn * (1 - storyOut));
          set.sideY(mix(24, 0, sideIn));
          set.sideOpacity(sideIn * (1 - storyOut));
          set.hintY(mix(0, -8, hintOut));
          set.hintOpacity(1 - hintOut);
        };

        let pendingProgress = 0;
        const queueMobileRender = (progress) => {
          pendingProgress = progress;
          if (mobileFrame) return;
          mobileFrame = requestAnimationFrame(() => {
            mobileFrame = 0;
            renderMobile(pendingProgress);
          });
        };

        const mobileTrigger = ScrollTrigger.create({
          trigger: ref.current,
          start: 'top top',
          end: 'bottom bottom',
          invalidateOnRefresh: true,
          snap: reducedMotion ? false : {
            snapTo: (value, trigger) => {
              // The footer/nav command owns the journey to the absolute top.
              // Do not let the hero's intermediate story snap interrupt it.
              if (navigatingToTop) return 0;
              if (trigger.direction > 0) return value < .90 ? .72 : 1;
              return value > .72 ? .72 : 0;
            },
            duration: { min: 1.1, max: 1.65 },
            delay: .08,
            ease: 'power2.inOut',
          },
          onUpdate: ({ progress }) => queueMobileRender(progress),
          onRefresh: ({ progress }) => queueMobileRender(progress),
        });
        renderMobile(mobileTrigger.progress);

        // A long reverse jump (notably Footer -> top) can finish between two
        // queued ScrollTrigger frames. Re-commit the real final progress once
        // scrolling settles, with a hard canonical state at the top boundary.
        const reconcileMobileHero = () => {
          ScrollTrigger.update();
          if (window.scrollY <= 2) {
            mobileTrigger.getTween()?.kill();
            pendingProgress = 0;
            if (mobileFrame) {
              cancelAnimationFrame(mobileFrame);
              mobileFrame = 0;
            }
            renderMobile(0);
            navigatingToTop = false;
            return;
          }
          queueMobileRender(mobileTrigger.progress);
        };
        window.addEventListener('nutraintel:scroll-settled', reconcileMobileHero);
        window.addEventListener('pageshow', reconcileMobileHero);

        cleanupMobileListeners = () => {
          window.removeEventListener('nutraintel:navigation-start', handleNavigationStart);
          window.removeEventListener('nutraintel:scroll-settled', reconcileMobileHero);
          window.removeEventListener('pageshow', reconcileMobileHero);
        };
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      tl.to(hint, { opacity: 0, duration: .05 }, .02)
        .fromTo('.wm-r', { opacity: 0, xPercent: 18 }, { opacity: 1, xPercent: 0, duration: compactIntro ? .055 : .08 }, timing.wordRight)
        .fromTo('.wm-l', { opacity: 0, xPercent: -18 }, { opacity: 1, xPercent: 0, duration: compactIntro ? .055 : .08 }, timing.wordLeft)
        .fromTo('.hero-tag', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: compactIntro ? .06 : .07 }, timing.tagIn)
        .to('.hero-wm', { yPercent: -150, scale: .72, duration: .12, ease: 'power1.in' }, timing.wordLift)
        .to('.hero-wm', { opacity: 0, duration: .06 }, timing.wordOut)
        .to('.hero-tag', { opacity: 0, y: -30, duration: .06 }, timing.tagOut)
        .fromTo('.hero-story', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .055 }, timing.storyIn)
        .fromTo('.hero-story-side', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .06 }, timing.sideIn)
        .to({}, { duration: .04 }, timing.pause)
        .to('.hero-story', { scale: .94, opacity: 0, duration: .09, ease: 'power2.in' }, timing.storyOut)
        .to({}, { duration: .03 }, timing.end);

    }, ref);
    return () => {
      if (mobileFrame) cancelAnimationFrame(mobileFrame);
      cleanupMobileListeners();
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero energy-hero" id="top" ref={ref} aria-labelledby="hero-title" data-section="0">
      <div className="hero-sticky">
        <div className="hero-bg mesh" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="grain" aria-hidden="true" />
        <div className="hero-mobile-fill" aria-hidden="true" />
        <div className="hero-wm" aria-hidden="true"><span className="wm-l">Nutra</span><span className="wm-gap" /><span className="wm-r">Intel<sup>®</sup></span></div>
        <p className="hero-tag">{t('hero.tag')}</p>
        <div className="hero-story">
          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-line">{t('hero.titleLine1')}</span>
            <span className="hero-title-line">
              <span>{t('hero.titlePrefix')} </span>
              <span className="highlight">{t('hero.titleHighlight')}</span>{' '}
              <span>{t('hero.titleTail')}</span>
            </span>
          </h1>
          <div className="hero-story-side">
            <p>
              {t('hero.subtitleBefore')}
              <strong>{t('hero.subtitleEmphasis')}</strong>
              {t('hero.subtitleBreak') && <br className="hero-subtitle-break" />}
              {t('hero.subtitleAfter')}
            </p>
            <div className="btns">
              <a className="btn btn-dark" href="#prelancio">{t('hero.cta')}</a>
              <a className="btn btn-line" href="#problema">
                {t('hero.discover')} <span className="discover-arrow" aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
        <div className="hero-hint" aria-hidden="true"><span>{t('hero.scroll')}</span><i><b /></i></div>
      </div>
    </section>
  );
}
