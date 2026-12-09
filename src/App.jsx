import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Hero from './components/HeroNew.jsx';
import SeeDeeper from './components/SeeDeeper.jsx';
import ProblemStory from './components/ProblemStory.jsx';
import Workflow from './components/Workflow.jsx';
import Consequences from './components/Consequences.jsx';
import ImpactSummary from './components/ImpactSummary.jsx';
import Video from './components/Video.jsx';
import Faq from './components/Faq.jsx';
import Prelaunch from './components/Prelaunch.jsx';
import NarrativeEnergy from './components/NarrativeEnergy.jsx';
import { Nav, Progress, Footer } from './components/Chrome.jsx';
import { useLanguage } from './i18n.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { t } = useLanguage();
  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touchInput = matchMedia('(pointer: coarse)').matches;
    const compactViewport = matchMedia('(max-width: 1024px)').matches;
    // Sotto questa soglia, o in presenza di un input touch, manteniamo lo
    // scroll nativo: evita che Lenis e le timeline scrubbed si smorzino a
    // vicenda e rende il movimento più direttamente legato al dito.
    const useNativeScroll = compactViewport || touchInput;
    // The mobile browser bar changes the visual viewport while the user drags.
    // Ignoring those tiny resizes keeps scrubbed scenes locked to the finger
    // instead of refreshing their measurements halfway through the gesture.
    ScrollTrigger.config({ ignoreMobileResize: useNativeScroll });
    const lenis = useNativeScroll ? null : new Lenis({
        lerp: touchInput ? .105 : .18,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: touchInput ? 1.14 : 1,
        virtualScroll: (data) => {
          const amount = Math.abs(data.deltaY);
          const trackpad = data.event.deltaMode === 0 && amount < 80;
          if (!trackpad || amount === 0) return true;
          const factor = amount > 28 ? .8 : 1;
          data.deltaY = Math.sign(data.deltaY) * Math.min(48, amount * factor);
          return true;
        },
        syncTouch: false,
        gestureOrientation: 'vertical',
        overscroll: false,
        anchors: { offset: -64 },
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      });
    const syncScroll = () => ScrollTrigger.update();
    const tickLenis = (time) => lenis.raf(time * 1000);
    if (lenis) {
      lenis.on('scroll', syncScroll);
      gsap.ticker.add(tickLenis);
    }
    // Keep the already crisp desktop response, but avoid large catch-up frames
    // after a busy paint on phones and tablets.
    if (touchInput) gsap.ticker.lagSmoothing(500, 33);
    else gsap.ticker.lagSmoothing(0);

    const navigateTo = (event) => {
      const target = event.detail?.target;
      const immediate = event.detail?.immediate === true;
      if (!Number.isFinite(target)) return;
      window.dispatchEvent(new CustomEvent('nutraintel:navigation-start', { detail: { target } }));
      if (lenis) {
        lenis.scrollTo(target, {
          immediate,
          duration: immediate ? 0 : .9,
          easing: (value) => 1 - Math.pow(1 - value, 3),
          onComplete: () => window.dispatchEvent(new CustomEvent('nutraintel:scroll-settled', { detail: { target } })),
        });
      } else {
        window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
      }
    };
    window.addEventListener('nutraintel:scroll-to', navigateTo);

    // Native mobile scrolling has no portable completion callback. A short
    // idle detector gives every shared ScrollTrigger scene one final,
    // deterministic render after a fast swipe or a long in-page navigation.
    let nativeSettleTimer = 0;
    const announceNativeSettle = () => {
      if (lenis) return;
      if (nativeSettleTimer) clearTimeout(nativeSettleTimer);
      nativeSettleTimer = window.setTimeout(() => {
        nativeSettleTimer = 0;
        ScrollTrigger.update();
        window.dispatchEvent(new CustomEvent('nutraintel:scroll-settled', { detail: { target: window.scrollY } }));
      }, 140);
    };
    if (!lenis) window.addEventListener('scroll', announceNativeSettle, { passive: true });

    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo('.nav', { yPercent: -110, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: '.hero', start: '18% top', end: '24% top', scrub: true } });
        gsap.utils.toArray('[data-fade], [data-blur], [data-blur-simple]').forEach((el) => {
          gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .75, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        });
      }
    });

    let refreshFrame = 0;
    const refresh = () => {
      if (refreshFrame) cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0;
        ScrollTrigger.refresh(true);
        ScrollTrigger.update();
      });
    };
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('orientationchange', refresh);
    return () => {
      ctx.revert();
      if (lenis) {
        lenis.off('scroll', syncScroll);
        lenis.destroy();
        gsap.ticker.remove(tickLenis);
      }
      gsap.ticker.lagSmoothing(500, 33);
      if (refreshFrame) cancelAnimationFrame(refreshFrame);
      if (nativeSettleTimer) clearTimeout(nativeSettleTimer);
      window.removeEventListener('nutraintel:scroll-to', navigateTo);
      if (!lenis) window.removeEventListener('scroll', announceNativeSettle);
      window.removeEventListener('load', refresh);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener('orientationchange', refresh);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">{t('nav.skip')}</a>
      <Nav />
      <Progress />
      <NarrativeEnergy />
      <main id="main">
        <Hero />
        <ProblemStory />
        <SeeDeeper />
        <Workflow />
        <Consequences />
        <ImpactSummary />
        <Video />
        <Faq />
        <Prelaunch />
      </main>
      <Footer />
    </>
  );
}


