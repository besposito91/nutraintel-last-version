import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const get = (selector) => document.querySelector(selector);

export default function NarrativeEnergy() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const root = ref.current;
    const hero = get('.hero');
    const problems = get('.split-problems');
    const lastProblemCard = problems?.querySelector('.problem-card:last-child');
    const solution = get('.solution-triangle-section');
    const usecases = get('.usecases');
    const consequences = get('.consequences');
    if (!root || !hero || !problems || !solution || !usecases || !consequences) return undefined;

    const core = root.querySelector('.narrative-core');
    const mobileBackdrop = root.querySelector('.narrative-mobile-backdrop');
    const logo = root.querySelector('.narrative-logo');
    const pair = root.querySelector('.narrative-pair');
    const doctor = root.querySelector('.narrative-particle-doctor');
    const patient = root.querySelector('.narrative-particle-patient');
    const particles = [doctor, patient];
    const rings = root.querySelectorAll('.narrative-ring');
    const shade = root.querySelector('.narrative-shade');
    const fracture = root.querySelector('.narrative-fracture');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Keep the established desktop choreography untouched. The lighter,
    // finger-locked renderer is used only by the actual mobile layout.
    const compactMotion = matchMedia('(max-width: 720px)').matches;
    // The rendered width includes GSAP's current scale. After a long reverse
    // scroll the logo may still be scaled when the opening heads are measured.
    // Use its layout width so both heads return to the same position every time.
    const logoSize = () => logo.offsetWidth;
    const mobileStemTop = -.188;
    const mobileHeadGap = 8;
    const mobileHeadY = (particle, scale, size = logoSize()) => (
      size * mobileStemTop - particle.offsetWidth * scale * .5 - mobileHeadGap
    );
    const blueHead = () => ({
      x: logoSize() * .263,
      y: compactMotion ? mobileHeadY(doctor, .275) : logoSize() * -.305
    });
    
    const greenHead = () => ({
      x: logoSize() * -.233,
      y: compactMotion ? mobileHeadY(patient, .26) : logoSize() * -.300
    });

    const ctx = gsap.context(() => {
      gsap.set(core, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: .14, rotation: 0, autoAlpha: 0, force3D: true });
      gsap.set(mobileBackdrop, { opacity: 0, visibility: 'visible', force3D: true });
      gsap.set(logo, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, force3D: true });
      gsap.set(pair, { xPercent: -50, yPercent: -50, rotation: 0, autoAlpha: 1 });
      gsap.set(doctor, { x: () => blueHead().x, y: () => blueHead().y, scale: compactMotion ? .275 : .39, rotation: 0, autoAlpha: 1, force3D: true });
      gsap.set(patient, { x: () => greenHead().x, y: () => greenHead().y, scale: compactMotion ? .26 : .37, rotation: 0, autoAlpha: 1, force3D: true });
      gsap.set(rings, { scale: .5, autoAlpha: 0 });
      gsap.set(shade, { autoAlpha: 0 });
      gsap.set(fracture, { xPercent: -50, yPercent: -50, scale: .45, rotation: -16, autoAlpha: 0 });

      if (reduced) {
        gsap.set(core, { autoAlpha: 0 });
        gsap.set(logo, { autoAlpha: 1, scale: 1 });
        return;
      }

      const orbit = gsap.to(pair, { rotation: 360, duration: 7.5, repeat: -1, ease: 'none', paused: true });
      // Keep every narrative transition locked to the real scroll position.
      // A numeric scrub adds a small chase animation which feels pleasant with a
      // mouse wheel, but becomes visible as lag when a finger moves slowly.
      const storyScrub = true;
      const consequenceScrub = true;
      const heroFillScale = () => {
        if (!compactMotion) return 4.4;

        // Cover the complete mobile viewport (including its corners) instead
        // of relying on a fixed scale that varies with the screen ratio.
        const diameter = core.offsetWidth || Math.max(innerWidth, innerHeight);
        return (Math.hypot(innerWidth, innerHeight) / diameter) * 1.18;
      };
      const clamp = gsap.utils.clamp;
      const mix = gsap.utils.interpolate;
      const smooth = (start, end, value) => {
        const t = clamp(0, 1, (value - start) / (end - start));
        return t * t * (3 - 2 * t);
      };
      const linear = (start, end, value) => clamp(0, 1, (value - start) / (end - start));
      const cubicPoint = (start, controlA, controlB, end, value) => {
        const t = clamp(0, 1, value);
        const inverse = 1 - t;
        return {
          x: inverse ** 3 * start.x + 3 * inverse * inverse * t * controlA.x + 3 * inverse * t * t * controlB.x + t ** 3 * end.x,
          y: inverse ** 3 * start.y + 3 * inverse * inverse * t * controlA.y + 3 * inverse * t * t * controlB.y + t ** 3 * end.y,
        };
      };
      const sampleCurve = (points, value) => {
        const scaled = clamp(0, 1, value) * (points.length - 1);
        const index = Math.min(points.length - 2, Math.floor(scaled));
        const t = scaled - index;
        const p0 = points[Math.max(0, index - 1)];
        const p1 = points[index];
        const p2 = points[index + 1];
        const p3 = points[Math.min(points.length - 1, index + 2)];
        const t2 = t * t;
        const t3 = t2 * t;
        return {
          x: .5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          y: .5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
        };
      };
      let measuredLogo = logoSize();
      const desktopReach = compactMotion ? .54 : .40;
      const doctorPath = [
        { x: .263, y: -.305 },
        { x: .29, y: -.270 },
        { x: desktopReach, y: .04 }, { x: desktopReach * .98, y: .70 },
        { x: .24, y: .60 }, { x: .075, y: .20 }, { x: 0, y: 0 },
      ];
      const patientPath = [
        { x: -.233, y: -.300 },
        { x: -.30, y: -.265 },
        { x: -desktopReach, y: .09 }, { x: -desktopReach * .98, y: .65 },
        { x: -.24, y: .57 }, { x: -.075, y: .18 }, { x: 0, y: 0 },
      ];
      // Touch input benefits from a longer gesture, while the desktop wheel
      // needs a shorter, denser opening. Keeping the two timing maps separate
      // avoids slowing down the desktop animation without changing mobile.
      const heroPhases = compactMotion ? {
        pathEnd: .57,
        travelStart: .04, travelEnd: .25,
        gatherStart: .34, gatherEnd: .53,
        fadeStart: .53, fadeEnd: .59,
        logoStart: .27, logoEnd: .47,
        coreStart: .54, coreIntroEnd: .62,
        coreGrowEnd: .70, coreFillEnd: .84, coreHoldEnd: .91,
        rotationStart: .55,
      } : {
        pathEnd: .37,
        travelStart: .025, travelEnd: .13,
        gatherStart: .16, gatherEnd: .32,
        fadeStart: .31, fadeEnd: .38,
        logoStart: .14, logoEnd: .31,
        coreStart: .34, coreIntroEnd: .40,
        coreGrowEnd: .47, coreFillEnd: .62, coreHoldEnd: .82,
        rotationStart: .35,
      };

      // ScrollTrigger already runs its updates on the browser animation frame.
      // On mobile, quick setters avoid rebuilding GSAP tweens for every tiny
      // touch delta and keep all writes limited to compositor-only properties.
      const mobileSet = compactMotion ? {
        doctorX: gsap.quickSetter(doctor, 'x', 'px'),
        doctorY: gsap.quickSetter(doctor, 'y', 'px'),
        doctorScale: gsap.quickSetter(doctor, 'scale'),
        doctorOpacity: gsap.quickSetter(doctor, 'opacity'),
        patientX: gsap.quickSetter(patient, 'x', 'px'),
        patientY: gsap.quickSetter(patient, 'y', 'px'),
        patientScale: gsap.quickSetter(patient, 'scale'),
        patientOpacity: gsap.quickSetter(patient, 'opacity'),
        logoY: gsap.quickSetter(logo, 'y', 'px'),
        logoScale: gsap.quickSetter(logo, 'scale'),
        logoOpacity: gsap.quickSetter(logo, 'opacity'),
        coreScale: gsap.quickSetter(core, 'scale'),
        coreOpacity: gsap.quickSetter(core, 'opacity'),
        backdropOpacity: gsap.quickSetter(mobileBackdrop, 'opacity'),
      } : null;
      if (compactMotion) core.style.visibility = 'visible';

      const renderHero = (progress) => {
        /*
         * Mobile uses a deliberately lighter path. Two quadratic arcs replace
         * the seven-point spline and the sphere grows in one continuous pass.
         * This keeps the visual story intact while making slow finger scrolling
         * track the gesture without the former frame-to-frame jumps.
         */
        if (compactMotion) {
          // The mobile logo width can settle after the first font/image pass
          // or after the browser chrome changes the visual viewport. Reading
          // it here prevents a stale opening position after a fast jump back.
          measuredLogo = logoSize();
          const pathProgress = smooth(.015, .36, progress);
          const doctorStart = { x: .263, y: mobileHeadY(doctor, .275, measuredLogo) / measuredLogo };
          const patientStart = { x: -.233, y: mobileHeadY(patient, .26, measuredLogo) / measuredLogo };
          const mergePoint = { x: 0, y: .08 };
          const doctorPoint = cubicPoint(doctorStart, { x: .28, y: -.13 }, { x: .20, y: .035 }, mergePoint, pathProgress);
          const patientPoint = cubicPoint(patientStart, { x: -.25, y: -.11 }, { x: -.18, y: .04 }, mergePoint, pathProgress);
          const particleGrowth = smooth(.035, .20, progress);
          const particleMerge = smooth(.21, .36, progress);
          const particleScale = mix(mix(.275, .335, particleGrowth), .06, particleMerge);
          const particleAlpha = 1 - smooth(.30, .375, progress);

          mobileSet.doctorX(doctorPoint.x * measuredLogo);
          mobileSet.doctorY(doctorPoint.y * measuredLogo);
          mobileSet.doctorScale(particleScale);
          mobileSet.doctorOpacity(particleAlpha);
          mobileSet.patientX(patientPoint.x * measuredLogo);
          mobileSet.patientY(patientPoint.y * measuredLogo);
          mobileSet.patientScale(particleScale * .94);
          mobileSet.patientOpacity(particleAlpha);

          // Il logo condiviso esce prima dell'ingresso del wordmark dell'Hero:
          // su mobile i due elementi non devono restare sovrapposti.
          const logoFade = smooth(.045, .20, progress);
          mobileSet.logoY(mix(0, -18, logoFade));
          mobileSet.logoScale(mix(1, .965, logoFade));
          mobileSet.logoOpacity(1 - logoFade);

          // HeroNew disegna la sfera mobile dell'Hero. Il core condiviso resta
          // pronto alla stessa scala per prendere il suo posto esattamente al
          // confine con la sequenza di rottura.
          mobileSet.coreScale(.18);
          mobileSet.coreOpacity(0);
          mobileSet.backdropOpacity(0);
          return;
        }

        const pathProgress = clamp(0, 1, progress / heroPhases.pathEnd);
        const doctorPoint = sampleCurve(doctorPath, pathProgress);
        const patientPoint = sampleCurve(patientPath, pathProgress);
        const travelScale = mix(.39, .43, smooth(heroPhases.travelStart, heroPhases.travelEnd, progress));
        const gatherScale = mix(travelScale, .23, smooth(heroPhases.gatherStart, heroPhases.gatherEnd, progress));
        const particleScale = mix(gatherScale, .055, smooth(heroPhases.fadeStart, heroPhases.fadeEnd, progress));
        const particleAlpha = 1 - smooth(heroPhases.fadeStart + .005, heroPhases.fadeEnd, progress);

        gsap.set(doctor, {
          x: doctorPoint.x * measuredLogo,
          y: doctorPoint.y * measuredLogo,
          scale: particleScale,
          rotation: pathProgress * 305,
          autoAlpha: particleAlpha,
        });
        gsap.set(patient, {
          x: patientPoint.x * measuredLogo,
          y: patientPoint.y * measuredLogo,
          scale: particleScale * .94,
          rotation: pathProgress * -305,
          autoAlpha: particleAlpha,
        });

        const logoFade = smooth(heroPhases.logoStart, heroPhases.logoEnd, progress);
        gsap.set(logo, {
          y: mix(0, -28, logoFade),
          scale: mix(1, .94, logoFade),
          rotation: 0,
          autoAlpha: 1 - logoFade,
        });

        let coreScale = .14;
        let coreAlpha = 0;
        if (progress >= heroPhases.coreStart && progress < heroPhases.coreIntroEnd) {
          const t = smooth(heroPhases.coreStart, heroPhases.coreIntroEnd, progress);
          coreScale = mix(.14, .20, t);
          coreAlpha = mix(0, .62, t);
        } else if (progress >= heroPhases.coreIntroEnd && progress < heroPhases.coreGrowEnd) {
          const t = smooth(heroPhases.coreIntroEnd, heroPhases.coreGrowEnd, progress);
          coreScale = mix(.20, .48, t);
          coreAlpha = mix(.62, .98, t);
        } else if (progress >= heroPhases.coreGrowEnd && progress < heroPhases.coreFillEnd) {
          const t = smooth(heroPhases.coreGrowEnd, heroPhases.coreFillEnd, progress);
          coreScale = mix(.48, heroFillScale(), t);
          coreAlpha = mix(.98, .96, t);
        } else if (progress >= heroPhases.coreFillEnd && progress < heroPhases.coreHoldEnd) {
          coreScale = heroFillScale();
          coreAlpha = .96;
        } else if (progress >= heroPhases.coreHoldEnd) {
          const t = smooth(heroPhases.coreHoldEnd, 1, progress);
          coreScale = mix(heroFillScale(), .18, t);
          coreAlpha = mix(.96, 1, t);
        }
        gsap.set(core, {
          x: 0,
          y: 0,
          scale: coreScale,
          rotation: mix(0, 118, smooth(heroPhases.rotationStart, 1, progress)),
          autoAlpha: coreAlpha,
        });
      };

      // Other section timelines share the same energy sphere. ScrollTrigger
      // evaluates all of them in one update; committing the active hero state
      // at the end of the browser frame prevents an inactive following section
      // from briefly restoring its own starting transform.
      let heroFrame = 0;
      let pendingHeroProgress = 0;
      const queueHeroRender = (progress) => {
        pendingHeroProgress = progress;
        // ScrollTrigger already updates on the animation frame. A second RAF
        // made the mobile logo trail the real scroll position by one frame.
        if (compactMotion) {
          renderHero(pendingHeroProgress);
          return;
        }
        if (heroFrame) return;
        heroFrame = requestAnimationFrame(() => {
          heroFrame = 0;
          renderHero(pendingHeroProgress);
        });
      };
      // Tutte le sezioni successive condividono la stessa sfera. Il commit in
      // requestAnimationFrame avviene dopo che ScrollTrigger ha valutato anche
      // le timeline inattive, impedendo loro di ripristinare la scala iniziale
      // sopra lo stato mobile dell'Hero.
      const commitHeroRender = queueHeroRender;

      const heroTrigger = ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onRefreshInit: () => { measuredLogo = logoSize(); },
        onRefresh: ({ progress, isActive }) => {
          if (compactMotion) {
            if (isActive || window.scrollY <= 1) commitHeroRender(progress);
            return;
          }
          const rect = hero.getBoundingClientRect();
          if (isActive || rect.bottom > 0) commitHeroRender(progress);
        },
        onUpdate: ({ progress, isActive }) => {
          if (compactMotion) {
            if (isActive) commitHeroRender(progress);
            return;
          }
          const rect = hero.getBoundingClientRect();
          if (isActive || (rect.top >= -1 && rect.top < innerHeight)) commitHeroRender(progress);
        },
      });
      if (hero.getBoundingClientRect().bottom > 0) renderHero(heroTrigger.progress);

      const splitTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: problems,
          start: 'top bottom',
          // Complete the mobile break sooner; the previous 82vh-long split
          // made the response feel delayed even though it was scroll-linked.
          end: compactMotion ? 'top 52%' : 'bottom bottom',
          scrub: storyScrub,
          invalidateOnRefresh: true,
          onEnter: () => { orbit.pause(); gsap.set(pair, { rotation: 0 }); },
          onLeaveBack: () => { orbit.pause(); gsap.set(pair, { rotation: 0 }); },
        },
      });

      if (compactMotion) {
        splitTimeline
          // Handoff dalla sfera dell'Hero al core condiviso: stessa posizione
          // e stessa misura finale, quindi nessun salto al cambio sezione.
          .fromTo(core, {
            autoAlpha: 1,
            scale: .18,
            rotation: 118,
          }, {
            autoAlpha: 1,
            scale: .14,
            rotation: 132,
            duration: .14,
            ease: 'sine.inOut',
            immediateRender: false,
          }, 0)
          .set(pair, { rotation: 0 }, 0)
          // Prima compare la frattura sopra la sfera, poi il core si spegne e
          // le due parti escono dal centro con una corsa leggibile al dito.
          .fromTo(fracture, { autoAlpha: 0, scale: .36, rotation: -14 }, { autoAlpha: 1, scale: 1.08, rotation: 8, duration: .20, ease: 'power2.out', immediateRender: false }, .07)
          .to(core, { autoAlpha: 0, scale: .06, duration: .16, ease: 'power2.in' }, .13)
          .to(fracture, { autoAlpha: 0, scale: 1.72, rotation: 25, duration: .28, ease: 'power2.in' }, .24)
          .fromTo(doctor, { x: 0, y: 0, scale: .08, autoAlpha: 0 }, { x: () => -innerWidth * .34, y: () => innerHeight * .23, scale: .76, autoAlpha: 1, duration: .54, ease: 'power1.out', immediateRender: false }, .29)
          .fromTo(patient, { x: 0, y: 0, scale: .08, autoAlpha: 0 }, { x: () => innerWidth * .34, y: () => innerHeight * .25, scale: .76, autoAlpha: 1, duration: .54, ease: 'power1.out', immediateRender: false }, .29);
      } else {
        splitTimeline
          .to(core, { autoAlpha: 1, scale: .22, rotation: 132, duration: .05 }, 0)
          .fromTo(fracture, { autoAlpha: 0, scale: .45, rotation: -16 }, { autoAlpha: 1, scale: 1.05, rotation: 8, duration: .09, ease: 'power3.out', immediateRender: false }, .025)
          .to(fracture, { autoAlpha: 0, scale: 1.65, rotation: 25, duration: .14, ease: 'power2.in' }, .095)
          .to(core, { autoAlpha: 0, scale: .08, duration: .08, ease: 'power2.in' }, .10)
          .set(pair, { rotation: 0 }, .11)
          .fromTo(doctor, { x: 0, y: 0, scale: .1, autoAlpha: 0 }, { x: () => -Math.min(innerWidth * .39, 620), y: () => innerHeight * .14, scale: 1.06, autoAlpha: 1, duration: .28, ease: 'power2.out', immediateRender: false }, .18)
          .fromTo(patient, { x: 0, y: 0, scale: .1, autoAlpha: 0 }, { x: () => Math.min(innerWidth * .39, 620), y: () => innerHeight * .21, scale: 1.06, autoAlpha: 1, duration: .28, ease: 'power2.out', immediateRender: false }, .18)
          .to(doctor, { x: () => -Math.min(innerWidth * .32, 520), y: () => innerHeight * .28, scale: .88, duration: .48, ease: 'power1.inOut' }, .50)
          .to(patient, { x: () => Math.min(innerWidth * .32, 520), y: () => innerHeight * .28, scale: .88, duration: .48, ease: 'power1.inOut' }, .50)
          .to(rings, { autoAlpha: .75, scale: 1.7, stagger: .014, duration: .08, ease: 'power2.out' }, .035)
          .to(rings, { autoAlpha: 0, scale: 2.25, duration: .07, ease: 'power2.in' }, .10);
      }

      const expandedScale = () => {
        if (compactMotion) {
          const diameter = core.offsetWidth || Math.max(innerWidth, innerHeight);
          return (Math.hypot(innerWidth, innerHeight) / diameter) * 1.06;
        }
        const coreDiameter = Math.min(Math.max(innerWidth, innerHeight) * .7, 1020);
        return (Math.hypot(innerWidth, innerHeight) / coreDiameter) * 1.12;
      };
      const ecosystemScale = () => {
        if (innerWidth <= 720) return .82;
        if (innerWidth <= 1100) return .96;
        return 1.08;
      };

      const solutionTimeline = gsap.timeline({
        scrollTrigger: compactMotion ? {
          // La fusione comincia mentre l'ultima card sta lasciando il
          // viewport e prosegue lungo il raccordo testuale. In questo modo le
          // due bolle hanno abbastanza corsa per essere davvero percepite.
          trigger: lastProblemCard || problems,
          start: 'bottom 90%',
          endTrigger: solution,
          end: 'top 10%',
          scrub: storyScrub,
          invalidateOnRefresh: true,
        } : {
          trigger: solution,
          start: 'top bottom',
          end: 'top top',
          scrub: storyScrub,
          invalidateOnRefresh: true,
        },
      });

      if (compactMotion) {
        solutionTimeline
          // Primo avvicinamento: le bolle emergono dai lati dell'ultima card
          // e salgono verso il centro mantenendo distinti i due colori.
          .to(doctor, {
            x: () => -innerWidth * .20,
            y: () => innerHeight * .08,
            scale: .82,
            autoAlpha: .96,
            duration: .28,
            ease: 'sine.inOut',
          }, 0)
          .to(patient, {
            x: () => innerWidth * .20,
            y: () => innerHeight * .08,
            scale: .82,
            autoAlpha: .96,
            duration: .28,
            ease: 'sine.inOut',
          }, 0)
          // Secondo avvicinamento: le due superfici si sovrappongono prima
          // che la sfera comune prenda il loro posto.
          .to(doctor, {
            x: () => -innerWidth * .055,
            y: 0,
            scale: .74,
            duration: .30,
            ease: 'power2.inOut',
          }, .26)
          .to(patient, {
            x: () => innerWidth * .055,
            y: 0,
            scale: .74,
            duration: .30,
            ease: 'power2.inOut',
          }, .26)
          // Mobile hand-off: the side spheres finish disappearing before the
          // common sphere becomes readable. This prevents three simultaneous
          // spheres when the same sequence is played backwards.
          .fromTo(core, {
            autoAlpha: 0,
            scale: .08,
            rotation: 138,
          }, {
            autoAlpha: .82,
            scale: .16,
            rotation: 176,
            duration: .16,
            ease: 'power2.out',
            immediateRender: false,
          }, .66)
          .to(doctor, {
            x: 0,
            y: 0,
            scale: .34,
            autoAlpha: 0,
            duration: .12,
            ease: 'power2.in',
          }, .54)
          .to(patient, {
            x: 0,
            y: 0,
            scale: .34,
            autoAlpha: 0,
            duration: .12,
            ease: 'power2.in',
          }, .54)
          .fromTo(rings, {
            autoAlpha: 0,
            scale: .72,
          }, {
            autoAlpha: .5,
            scale: 1.18,
            duration: .16,
            stagger: .025,
            ease: 'power2.out',
            immediateRender: false,
          }, .66)
          .to(rings, {
            autoAlpha: 0,
            scale: 1.55,
            duration: .18,
            ease: 'power2.in',
          }, .80)
          // La bolla nata dalla fusione cresce senza scatti fino alla misura
          // usata come fondale dell'Ecosistema.
          .to(core, {
            scale: ecosystemScale,
            autoAlpha: .16,
            rotation: 232,
            duration: .36,
            ease: 'power2.inOut',
          }, .78)
          .to(core, {
            scale: ecosystemScale,
            autoAlpha: .14,
            rotation: 246,
            duration: .12,
            ease: 'none',
          }, 1.14);
      } else {
        solutionTimeline
          // The start matches the last frame of the split exactly. Explicit
          // endpoints keep a reverse render independent of the section that
          // happened to paint the shared elements in the previous frame.
          .fromTo(doctor, {
            x: () => -Math.min(innerWidth * .32, 520), y: () => innerHeight * .28,
            scale: .88, autoAlpha: 1,
          }, {
            x: 0, y: 0, scale: .68, autoAlpha: 1,
            duration: .09, ease: 'power2.inOut', immediateRender: false,
          }, 0)
          .fromTo(patient, {
            x: () => Math.min(innerWidth * .32, 520), y: () => innerHeight * .28,
            scale: .88, autoAlpha: 1,
          }, {
            x: 0, y: 0, scale: .68, autoAlpha: 1,
            duration: .09, ease: 'power2.inOut', immediateRender: false,
          }, 0)
          .to(particles, { autoAlpha: 0, scale: .1, duration: .05, ease: 'sine.inOut' }, .09)
          .fromTo(core, {
            autoAlpha: 0, scale: .08, rotation: 132,
          }, {
            autoAlpha: 1, scale: .17, rotation: 160,
            duration: .09, ease: 'sine.inOut', immediateRender: false,
          }, .14)
          .to(core, { scale: ecosystemScale, autoAlpha: .16, rotation: 215, duration: .25, ease: 'power2.inOut' }, .23)
          .to(core, { scale: ecosystemScale, autoAlpha: .14, rotation: 246, duration: .52, ease: 'none' }, .48);
      }

      const setX = gsap.quickSetter(core, 'x', 'px');
      const setY = gsap.quickSetter(core, 'y', 'px');
      const setRotation = gsap.quickSetter(core, 'rotation', 'deg');
      const setScale = gsap.quickSetter(core, 'scale');
      const setOpacity = gsap.quickSetter(core, 'opacity');
      const usecasePoint = () => ({
        x: 0,
        y: innerHeight * (compactMotion ? .1 : .12),
      });
      const usecaseSphereScale = () => compactMotion ? .18 : .05;
      // Mobile keeps a small, quiet marker through the Use-case carousel. It
      // grows into the full background only when Consequences actually enters.
      const usecaseSphereOpacity = compactMotion ? .16 : .36;
      const usecaseEntryOpacity = (progress) => (
        gsap.utils.interpolate(.14, usecaseSphereOpacity, progress)
      );

      const placeUsecaseEntry = (progress) => {
        if (compactMotion) {
          const end = usecasePoint();
          const eased = gsap.parseEase('sine.inOut')(progress);
          gsap.set(core, { force3D: false });
          setX(0);
          setY(gsap.utils.interpolate(0, end.y, eased));
          setRotation(gsap.utils.interpolate(246, 305, eased));
          setScale(gsap.utils.interpolate(ecosystemScale(), usecaseSphereScale(), eased));
          setOpacity(usecaseEntryOpacity(progress));
          gsap.set(mobileBackdrop, { opacity: 0 });
          core.style.visibility = 'inherit';
          return;
        }
        const end = usecasePoint();
        const eased = gsap.parseEase('sine.inOut')(progress);
        gsap.set(core, { force3D: false });
        setX(0);
        setY(gsap.utils.interpolate(0, end.y, eased));
        setRotation(gsap.utils.interpolate(246, 305, eased));
        setScale(gsap.utils.interpolate(ecosystemScale(), usecaseSphereScale(), eased));
        setOpacity(usecaseEntryOpacity(progress));
        core.style.visibility = 'inherit';
      };

      const setUsecaseTransitionRendering = (active) => {
        core.style.willChange = active ? 'opacity' : 'transform, opacity';
        gsap.set(core, { force3D: !active });
      };

      // Once the Ecosystem has left the viewport, Mobile keeps only a small,
      // restrained sphere through the Use-case cards. The full-viewport fill
      // belongs exclusively to Consequences.
      const setMobileIntermediateSphere = () => {
        const point = usecasePoint();
        gsap.set(core, {
          x: point.x,
          y: point.y,
          scale: usecaseSphereScale(),
          autoAlpha: usecaseSphereOpacity,
          rotation: 305,
          force3D: false,
        });
        gsap.set(mobileBackdrop, { opacity: 0 });
      };

      const usecaseEntryTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: usecases,
          start: 'top bottom',
          end: 'top top',
          // On mobile this chapter is now a steady intermediate sphere. Keep
          // it locked to the real scroll position: a numeric chase can keep
          // repainting the large sphere after a quick reverse navigation.
          scrub: storyScrub,
          invalidateOnRefresh: true,
          onEnter: () => setUsecaseTransitionRendering(true),
          onEnterBack: () => setUsecaseTransitionRendering(true),
          onLeave: () => setUsecaseTransitionRendering(false),
          onLeaveBack: () => setUsecaseTransitionRendering(false),
        },
      });

      if (compactMotion) {
        // Shrink continuously while leaving Ecosystem. The resulting small
        // marker remains stable behind the Use-case cards in both directions.
        usecaseEntryTimeline
          .fromTo(core, {
            x: 0,
            y: 0,
            scale: ecosystemScale,
            autoAlpha: .14,
            rotation: 246,
            force3D: false,
          }, {
            x: 0,
            y: () => usecasePoint().y,
            scale: usecaseSphereScale,
            autoAlpha: usecaseSphereOpacity,
            rotation: 305,
            force3D: false,
            duration: 1,
            ease: 'sine.inOut',
            immediateRender: false,
          }, 0)
          .fromTo(mobileBackdrop, {
            opacity: 0,
          }, {
            opacity: 0,
            duration: 1,
            ease: 'none',
            immediateRender: true,
          }, 0);
      } else {
        usecaseEntryTimeline.fromTo(
          core,
          {
            x: 0,
            y: 0,
            scale: ecosystemScale,
            autoAlpha: .14,
            rotation: 246,
            force3D: false,
          },
          {
            x: 0,
            y: () => usecasePoint().y,
            scale: usecaseSphereScale,
            autoAlpha: usecaseSphereOpacity,
            rotation: 305,
            force3D: false,
            duration: 1,
            ease: 'sine.inOut',
            immediateRender: false,
          },
        );
      }
      const usecaseEntryTrigger = usecaseEntryTimeline.scrollTrigger;

      const usecaseTrigger = ScrollTrigger.create({
        trigger: usecases,
        // The sphere is already animated continuously by usecaseEntryTrigger
        // while the use-case section crosses the viewport.  Activate the
        // steady slide state only after that transition has fully completed;
        // otherwise this trigger would force the final small scale halfway
        // through the movement and create a visible jump in both directions.
        start: 'top top',
        end: compactMotion ? 'bottom bottom' : 'bottom 50%',
        invalidateOnRefresh: true,
        onEnter: () => {
          if (compactMotion) {
            setMobileIntermediateSphere();
            return;
          }
          const point = usecasePoint();
          gsap.set(core, { autoAlpha: usecaseSphereOpacity, scale: usecaseSphereScale(), x: point.x, y: point.y, rotation: 305 });
        },
        onEnterBack: () => {
          if (compactMotion) {
            setMobileIntermediateSphere();
            return;
          }
          const point = usecasePoint();
          gsap.set(core, { autoAlpha: usecaseSphereOpacity, scale: usecaseSphereScale(), x: point.x, y: point.y, rotation: 305 });
        },
        onRefresh: ({ isActive }) => {
          const rect = usecases.getBoundingClientRect();
          if (!isActive && !(rect.top <= 1 && rect.bottom > 0)) return;
          if (compactMotion) {
            setMobileIntermediateSphere();
            return;
          }
          const point = usecasePoint();
          setX(point.x); setY(point.y); setRotation(305);
          setScale(usecaseSphereScale()); setOpacity(usecaseSphereOpacity); core.style.visibility = 'inherit';
        },
      });

      const initialMarkerCall = gsap.delayedCall(.2, () => {
        if (compactMotion) return;
        const rect = usecases.getBoundingClientRect();
        if (!usecaseTrigger.isActive && !(rect.top <= 1 && rect.bottom > 0)) return;
        const point = usecasePoint();
        gsap.set(core, { autoAlpha: usecaseSphereOpacity, scale: usecaseSphereScale(), x: point.x, y: point.y, rotation: 305 });
      });

      const restoreUsecaseSphere = () => {
        if (compactMotion) {
          gsap.set([logo, fracture], { autoAlpha: 0 });
          gsap.set(particles, { autoAlpha: 0 });
          setMobileIntermediateSphere();
          return;
        }
        const point = usecasePoint();
        gsap.set([logo, fracture], { autoAlpha: 0 });
        gsap.set(particles, { autoAlpha: 0 });
        gsap.set(core, {
          x: point.x,
          y: point.y,
          scale: usecaseSphereScale(),
          autoAlpha: usecaseSphereOpacity,
          rotation: 305,
        });
      };
      
      const consequenceTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: consequences,
          start: 'top bottom',
          end: compactMotion ? 'top 10%' : 'top 12%',
          // Mobile must remain tied to the finger. A numeric scrub kept
          // repainting this shared sphere after the swipe had already ended.
          scrub: consequenceScrub,
          invalidateOnRefresh: true,
      
          onEnter: () => {
            root.classList.add('is-closing');
          },
      
          onEnterBack: () => {
            root.classList.add('is-closing');
          },
      
          onLeaveBack: () => {
            if (compactMotion) {
              // Stop the numeric scrub chase at the boundary. Without this,
              // a fast upward swipe can leave the large Consequences sphere
              // on screen while the earlier pair animation has already begun.
              consequenceTimeline.scrollTrigger?.getTween()?.kill();
              consequenceTimeline.progress(0, true);
            }
            root.classList.remove('is-closing');
            restoreUsecaseSphere();
          },
        },
      });

      if (compactMotion) {
        // Only now, after the final Use-case card, does the restrained sphere
        // open into the full Consequences background.  The flat layer fades
        // in once the circular edge is already outside the viewport.
        consequenceTimeline
          .fromTo(core, {
            x: 0,
            y: () => usecasePoint().y,
            scale: usecaseSphereScale,
            autoAlpha: usecaseSphereOpacity,
            rotation: 305,
            force3D: false,
          }, {
            x: 0,
            y: 0,
            scale: .68,
            autoAlpha: .48,
            rotation: 326,
            force3D: false,
            duration: .34,
            ease: 'sine.out',
            immediateRender: false,
          }, 0)
          // Prima diventa chiaramente una sfera grande; solo nel secondo
          // tratto raggiunge i bordi del viewport e si trasforma in fondale.
          .to(core, {
            scale: expandedScale,
            autoAlpha: 1,
            rotation: 352,
            duration: .66,
            ease: 'power1.inOut',
          }, .34)
          .fromTo(rings, {
            autoAlpha: 0,
            scale: .72,
          }, {
            autoAlpha: .42,
            scale: 1.22,
            duration: .24,
            stagger: .025,
            ease: 'power2.out',
            immediateRender: false,
          }, .20)
          .to(rings, {
            autoAlpha: 0,
            scale: 1.72,
            duration: .36,
            ease: 'power2.in',
          }, .52)
          .fromTo(mobileBackdrop, {
            opacity: 0,
          }, {
            opacity: 1,
            duration: .34,
            ease: 'sine.inOut',
            immediateRender: true,
          }, 1)
          .to(core, {
            autoAlpha: 0,
            duration: .34,
            ease: 'sine.inOut',
          }, 1);
      } else {
        consequenceTimeline.fromTo(
          core,
          {
            x: () => usecasePoint().x,
            y: () => usecasePoint().y,
            scale: () => usecaseSphereScale(),
            autoAlpha: usecaseSphereOpacity,
            rotation: 305,
          },
          {
            x: 0,
            y: 0,
            scale: expandedScale,
            autoAlpha: 0.9,
            rotation: 382,
            duration: 0.78,
            ease: 'sine.inOut',
            immediateRender: false,
          },
          0,
        );

        consequenceTimeline
          .to(shade, { autoAlpha: .05, duration: .68, ease: 'power2.inOut' }, .18)
          .to(rings, { autoAlpha: 0, scale: 1.12, stagger: .04, duration: .46, ease: 'power2.out' }, .22)
          .to(core, { rotation: 405, duration: .22, ease: 'none' }, .78);
      }

      /*
       * Mobile lower chapters use one geometry-driven renderer. Previously the
       * entry timeline, the steady Use-case trigger and the Consequences
       * timeline could all write scale/y in the same frame, producing the
       * small -> large -> small jump visible near the section boundary.
       */
      const renderMobileLowerState = () => {
        if (!compactMotion) return false;

        const viewportHeight = Math.max(1, innerHeight);
        const consequenceRect = consequences.getBoundingClientRect();

        if (consequenceRect.top < viewportHeight) {
          const progress = clamp(0, 1, (viewportHeight - consequenceRect.top) / (viewportHeight * .92));
          const firstGrowth = smooth(0, .32, progress);
          const viewportGrowth = smooth(.32, .82, progress);
          const fillProgress = smooth(.86, 1, progress);
          const firstScale = mix(usecaseSphereScale(), .68, firstGrowth);
          const sphereScale = progress < .32
            ? firstScale
            : mix(.68, expandedScale(), viewportGrowth);
          const firstOpacity = mix(usecaseSphereOpacity, .48, firstGrowth);
          const sphereOpacity = progress < .32
            ? firstOpacity
            : mix(.48, 1, viewportGrowth);
          const ringProgress = clamp(0, 1, (progress - .12) / .58);
          const ringOpacity = Math.sin(Math.PI * ringProgress) * .42;

          root.classList.add('is-closing');
          gsap.set([logo, fracture], { autoAlpha: 0 });
          gsap.set(particles, { autoAlpha: 0 });
          gsap.set(core, {
            x: 0,
            y: mix(usecasePoint().y, 0, smooth(0, .30, progress)),
            scale: sphereScale,
            autoAlpha: sphereOpacity * (1 - fillProgress),
            rotation: mix(305, 352, smooth(0, 1, progress)),
            force3D: false,
          });
          gsap.set(rings, {
            autoAlpha: ringOpacity,
            scale: mix(.72, 1.72, ringProgress),
          });
          gsap.set(mobileBackdrop, { opacity: fillProgress });
          return true;
        }

        root.classList.remove('is-closing');
        const usecaseRect = usecases.getBoundingClientRect();
        if (usecaseRect.top < viewportHeight * .98 && usecaseRect.bottom > 0) {
          const progress = clamp(0, 1, (viewportHeight - usecaseRect.top) / viewportHeight);
          const eased = gsap.parseEase('sine.inOut')(progress);

          gsap.set([logo, fracture, rings], { autoAlpha: 0 });
          gsap.set(particles, { autoAlpha: 0 });
          gsap.set(core, {
            x: 0,
            y: mix(0, usecasePoint().y, eased),
            scale: mix(ecosystemScale(), usecaseSphereScale(), eased),
            autoAlpha: mix(.14, usecaseSphereOpacity, eased),
            rotation: mix(246, 305, eased),
            force3D: false,
          });
          gsap.set(mobileBackdrop, { opacity: 0 });
          return true;
        }

        return false;
      };

      if (compactMotion) {
        // The deterministic renderer above is the sole writer for these two
        // chapter transitions on mobile. Desktop timelines remain untouched.
        usecaseEntryTrigger.disable(false);
        usecaseTrigger.disable(false);
        consequenceTimeline.scrollTrigger?.disable(false);
      }

      /*
       * A browser refresh can restore the scroll position before images,
       * fonts and ScrollTrigger have finished measuring the document. Since
       * every chapter controls the same fixed sphere, the last refresh
       * callback used to win even when it belonged to a section above the
       * viewport. Reconcile the visual state from the current chapter after
       * all triggers have refreshed instead of relying on callback order.
       */
      const applyTimelineAtScroll = (timeline) => {
        const progress = timeline.scrollTrigger?.progress ?? 0;
        const scrubTween = timeline.scrollTrigger?.getTween?.();
        if (typeof scrubTween?.kill === 'function') scrubTween.kill();
        // Re-render at the measured scroll position without invalidating the
        // tweens. Invalidation on every reverse frame re-captured their start
        // values from the preceding chapter and made the sphere change size
        // before the actual merge/split animation.
        timeline.progress(Math.max(0, progress - .000001), true).progress(progress, true);
      };

      const reconcileNarrativeState = () => {
        measuredLogo = logoSize();

        // Top is an absolute visual state. During a long reverse jump several
        // scrubbed timelines may target the same fixed sphere in one frame;
        // stopping their catch-up tween here prevents a stale lower chapter
        // from repainting the large sphere behind the opening logo.
        if (window.scrollY <= 2) {
          [consequenceTimeline, usecaseEntryTimeline, solutionTimeline, splitTimeline].forEach((timeline) => {
            const scrubTween = timeline.scrollTrigger?.getTween?.();
            if (typeof scrubTween?.kill === 'function') scrubTween.kill();
          });
          root.classList.remove('is-closing', 'is-mobile-usecase');
          orbit.pause();
          gsap.set(pair, { rotation: 0, autoAlpha: 1 });
          gsap.set([rings, shade, fracture], { autoAlpha: 0 });
          gsap.set(mobileBackdrop, { opacity: 0 });
          renderHero(0);
          return;
        }

        if (renderMobileLowerState()) return;

        const consequenceRect = consequences.getBoundingClientRect();
        if (consequenceRect.top < innerHeight * .98) {
          root.classList.add('is-closing');
          gsap.set([logo, fracture], { autoAlpha: 0 });
          gsap.set(particles, { autoAlpha: 0 });
          applyTimelineAtScroll(consequenceTimeline);
          return;
        }

        root.classList.remove('is-closing');
        const usecaseRect = usecases.getBoundingClientRect();
        // Leave a small boundary tolerance: fractional viewport pixels can
        // otherwise make the following section appear "visible" while the
        // ecosystem still occupies the whole screen after a hash refresh.
        if (usecaseRect.top < innerHeight * .95 && usecaseRect.bottom > innerHeight * .05) {
          gsap.set([logo, fracture], { autoAlpha: 0 });
          gsap.set(particles, { autoAlpha: 0 });
          if (usecaseEntryTrigger.progress < 1 && usecaseRect.top > 0) {
            placeUsecaseEntry(usecaseEntryTrigger.progress);
          } else {
            restoreUsecaseSphere();
          }
          return;
        }

        const solutionRect = solution.getBoundingClientRect();
        // On desktop the section geometry is authoritative. During a rapid
        // reverse scroll GSAP may report the previous timeline progress for a
        // frame even though Ecosystem is already below the viewport; using
        // that stale value was what occasionally kept the large sphere alive
        // behind the Sfida cards. Keep the established mobile threshold.
        const solutionOwnsSphere = compactMotion
          ? window.scrollY >= solutionTimeline.scrollTrigger.start - 1
          : solutionRect.top < innerHeight - 1;
        if (solutionOwnsSphere) {
          gsap.set([logo, fracture], { autoAlpha: 0 });
          gsap.set(mobileBackdrop, { opacity: 0 });
          applyTimelineAtScroll(solutionTimeline);
          const mergeTime = solutionTimeline.time();
          // Match the actual hand-off in each timeline. The old desktop
          // cutoff (.075) hid both the pair and the core until .14, producing
          // a blank frame followed by an apparent jump on the way back.
          const mergeHandoff = compactMotion ? .66 : .14;
          if (mergeTime < mergeHandoff) gsap.set(core, { autoAlpha: 0 });
          if (mergeTime >= mergeHandoff) gsap.set(particles, { autoAlpha: 0 });
          return;
        }

        const problemRect = problems.getBoundingClientRect();
        const problemProgress = splitTimeline.scrollTrigger?.progress ?? 0;
        if (problemProgress > 0 || problemRect.top < innerHeight) {
          gsap.set(logo, { autoAlpha: 0 });
          gsap.set(mobileBackdrop, { opacity: 0 });
          applyTimelineAtScroll(splitTimeline);
          const splitTime = splitTimeline.time();
          // The central sphere and the two independent spheres are mutually
          // exclusive. These absolute boundary states also remove a fracture
          // left by a later timeline after a fast reverse jump.
          if (splitTime >= (compactMotion ? .29 : .18)) gsap.set(core, { autoAlpha: 0 });
          if (splitTime >= (compactMotion ? .52 : .235)) gsap.set(fracture, { autoAlpha: 0 });
          return;
        }

        gsap.set([fracture, rings], { autoAlpha: 0 });
        renderHero(heroTrigger.progress);
      };

      let reconcileFrame = 0;
      let settleFrame = 0;
      let mobileScrollFrame = 0;
      let lastScrollY = window.scrollY;
      const reconcileScrollFrame = () => {
        const currentY = window.scrollY;
        if (currentY < lastScrollY - .5 && !reconcileFrame) {
          reconcileFrame = requestAnimationFrame(() => {
            reconcileFrame = 0;
            reconcileNarrativeState();
          });
        }
        lastScrollY = currentY;
      };
      const reconcileMobileScroll = () => {
        if (!compactMotion || mobileScrollFrame) return;
        // ScrollTrigger and the browser both batch touch scrolling on RAF. By
        // registering this passive listener after the triggers, this commit is
        // queued after their writes and the current chapter always wins before
        // the frame is painted, even when a swipe skips several boundaries.
        mobileScrollFrame = requestAnimationFrame(() => {
          mobileScrollFrame = 0;
          reconcileNarrativeState();
        });
      };
      const scheduleReconcile = () => {
        if (reconcileFrame) cancelAnimationFrame(reconcileFrame);
        if (settleFrame) cancelAnimationFrame(settleFrame);
        reconcileFrame = requestAnimationFrame(() => {
          reconcileFrame = 0;
          // The second frame lets restored scroll position and the visual
          // viewport settle before reading section bounds.
          settleFrame = requestAnimationFrame(() => {
            settleFrame = 0;
            reconcileNarrativeState();
          });
        });
      };
      const reconcileWhenVisible = () => {
        if (document.visibilityState === 'visible') scheduleReconcile();
      };
      const reconcileAfterScroll = () => {
        ScrollTrigger.update();
        scheduleReconcile();
      };

      ScrollTrigger.addEventListener('refresh', scheduleReconcile);
      if (compactMotion) window.addEventListener('scroll', reconcileMobileScroll, { passive: true });
      else ScrollTrigger.addEventListener('update', reconcileScrollFrame);
      ScrollTrigger.addEventListener('scrollEnd', reconcileAfterScroll);
      window.addEventListener('pageshow', scheduleReconcile);
      window.addEventListener('load', scheduleReconcile);
      window.addEventListener('hashchange', scheduleReconcile);
      window.addEventListener('popstate', scheduleReconcile);
      window.addEventListener('nutraintel:scroll-settled', reconcileAfterScroll);
      document.addEventListener('visibilitychange', reconcileWhenVisible);
      scheduleReconcile();

      return () => {
        if (heroFrame) cancelAnimationFrame(heroFrame);
        if (reconcileFrame) cancelAnimationFrame(reconcileFrame);
        if (settleFrame) cancelAnimationFrame(settleFrame);
        if (mobileScrollFrame) cancelAnimationFrame(mobileScrollFrame);
        initialMarkerCall.kill();
        heroTrigger.kill();
        usecaseEntryTrigger.kill();
        usecaseTrigger.kill();
        ScrollTrigger.removeEventListener('refresh', scheduleReconcile);
        if (compactMotion) window.removeEventListener('scroll', reconcileMobileScroll);
        else ScrollTrigger.removeEventListener('update', reconcileScrollFrame);
        ScrollTrigger.removeEventListener('scrollEnd', reconcileAfterScroll);
        window.removeEventListener('pageshow', scheduleReconcile);
        window.removeEventListener('load', scheduleReconcile);
        window.removeEventListener('hashchange', scheduleReconcile);
        window.removeEventListener('popstate', scheduleReconcile);
        window.removeEventListener('nutraintel:scroll-settled', reconcileAfterScroll);
        document.removeEventListener('visibilitychange', reconcileWhenVisible);
        root.classList.remove('is-closing');
      };
    }, root);

    return () => {
      root.classList.remove('is-mobile-usecase');
      ctx.revert();
    };
  }, []);

  return (
    <div className="narrative-energy" ref={ref} aria-hidden="true">
      <div className="narrative-mobile-backdrop" />
      <div className="narrative-logo"><img src="./images/brand/nutraintel-product-logo.svg" alt="" loading="eager" fetchPriority="high" /></div>
      <div className="narrative-core"><i /><i /><span className="narrative-shade" /><span className="narrative-ring narrative-ring-a" /><span className="narrative-ring narrative-ring-b" /></div>
      <div className="narrative-fracture"><i /><i /><i /><i /><b /></div>
      <div className="narrative-pair">
        <i className="narrative-particle narrative-particle-doctor" />
        <i className="narrative-particle narrative-particle-patient" />
      </div>
    </div>
  );
}
