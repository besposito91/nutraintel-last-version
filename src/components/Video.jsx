import { useRef, useState } from 'react';
import { NUTRAINTEL_CONFIG } from '../config.js';
import { useLanguage } from '../i18n.jsx';
import useSectionAttentionPause from '../lib/useSectionAttentionPause.js';

export default function Video() {
  const [playing, setPlaying] = useState(false);
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  const url = (NUTRAINTEL_CONFIG.videoUrl || '').trim();
  const isDirectVideo = /\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(url);
  useSectionAttentionPause(sectionRef);

  return (
    <section ref={sectionRef} className="vid" id="video" aria-labelledby="vid-title" data-section="5">
      <div className="vid-head">
        <h2 id="vid-title" data-blur className="t-display">
          {t('video.titleBefore')}
          <strong className="highlight">{t('video.titleEmphasis')}</strong>
          {t('video.titleAfter')}
        </h2>
      </div>
      <div className="vid-card" data-fade>
        {!playing ? (
          <button
            className="vid-poster"
            type="button"
            aria-label={t('video.play')}
            onClick={() => url && setPlaying(true)}
          >
            <img
              className="vid-poster-image"
              src="./images/video/nutraintel-video-cover.webp"
              alt=""
              loading="lazy"
              decoding="async"
              width="1600"
              height="827"
            />
            <span className="vid-play" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </span>
            <span className="vid-note">{url ? t('video.label') : t('video.missing')}</span>
          </button>
        ) : isDirectVideo ? (
          <video
            className="vid-player"
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster="./images/video/nutraintel-video-cover.webp"
          >
            <source src={url} type="video/mp4" />
            {t('video.missing')}
          </video>
        ) : (
          <iframe src={url} title={t('video.iframe')} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        )}
      </div>
    </section>
  );
}
