import { Composition, Still } from 'remotion';
import { Explainer, type ExplainerProps } from './Explainer';
import { OgImage } from './OgImage';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './timing';

const defaultProps: ExplainerProps = { withMusic: false };

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="EstafetExplainer"
        component={Explainer}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
      <Still id="OgImage" component={OgImage} width={1200} height={630} />
    </>
  );
}
