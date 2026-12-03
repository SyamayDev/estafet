import { Player } from '@remotion/player';
import { Explainer } from '../../video/Explainer';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from '../../video/timing';

/** Dimuat lewat React.lazy dari LazyExplainerPlayer; tidak pernah ada di chunk awal. */
export default function ExplainerPlayer() {
  let reduce = false;
  try {
    reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    reduce = false;
  }
  return (
    <Player
      component={Explainer}
      inputProps={{ withMusic: false }}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      compositionWidth={WIDTH}
      compositionHeight={HEIGHT}
      controls
      // Dengan prefers-reduced-motion, video tidak diputar otomatis.
      autoPlay={!reduce}
      acknowledgeRemotionLicense
      style={{ width: '100%', aspectRatio: '16 / 9' }}
    />
  );
}
