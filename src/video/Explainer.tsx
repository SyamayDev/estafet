import { useEffect, useState, type ComponentType } from 'react';
import { AbsoluteFill, Audio, continueRender, delayRender, getRemotionEnvironment, Series, staticFile } from 'remotion';
import { Grain } from './parts/Grain';
import { S1Date } from './scenes/S1Date';
import { S2Raka } from './scenes/S2Raka';
import { S3Fork } from './scenes/S3Fork';
import { S4Numbers } from './scenes/S4Numbers';
import { S5Cia } from './scenes/S5Cia';
import { S6Estafet } from './scenes/S6Estafet';
import { S7How } from './scenes/S7How';
import { S8Cta } from './scenes/S8Cta';
import { color } from './theme';
import { SCENES, type SceneId } from './timing';

export type ExplainerProps = { withMusic?: boolean };

const sceneComponents: Record<SceneId, ComponentType> = {
  S1Date,
  S2Raka,
  S3Fork,
  S4Numbers,
  S5Cia,
  S6Estafet,
  S7How,
  S8Cta,
};

/** Saat render CLI, tunggu font siap supaya tidak ada frame dengan font fallback. */
export function useFontsReady() {
  const [handle] = useState(() => (getRemotionEnvironment().isRendering ? delayRender('Memuat font') : null));
  useEffect(() => {
    if (handle === null) return;
    document.fonts.ready.then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
}

/** Video penjelasan 90 detik (2700 frame @30fps). Animasi hanya dari frame. */
export function Explainer({ withMusic = false }: ExplainerProps) {
  useFontsReady();
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <Series>
        {SCENES.map((s) => {
          const Scene = sceneComponents[s.id];
          return (
            <Series.Sequence key={s.id} durationInFrames={s.duration} name={s.id}>
              <Scene />
            </Series.Sequence>
          );
        })}
      </Series>
      <Grain />
      {withMusic && <Audio src={staticFile('video/music.mp3')} />}
    </AbsoluteFill>
  );
}
