import {
  LOGO_MARK_ACCENT_POINTS,
  LOGO_MARK_EYES,
  LOGO_MARK_INK_PATHS,
  LOGO_MARK_LENSES,
  LOGO_MARK_TONE_CLASSES,
  LOGO_MARK_VIEW_BOX,
} from './LogoMark.constants';
import type { LogoMarkProps } from './LogoMark.interface';

export function LogoMark({ tone = 'dark', className }: LogoMarkProps) {
  const { ink, paper } = LOGO_MARK_TONE_CLASSES[tone];

  return (
    <svg viewBox={LOGO_MARK_VIEW_BOX} aria-hidden="true" className={className}>
      <g className={ink} fillRule="evenodd">
        {LOGO_MARK_INK_PATHS.map((path) => (
          <path key={path.id} d={path.d} />
        ))}
      </g>
      <path className={paper} d={LOGO_MARK_LENSES} />
      {LOGO_MARK_EYES.map((eye) => (
        <g key={eye.id}>
          <circle className={ink} cx={eye.cx} cy={eye.cy} r="15" />
          <circle className={paper} cx={eye.cx - 5} cy={eye.cy - 5} r="5" />
        </g>
      ))}
      <g className="fill-brand">
        {LOGO_MARK_ACCENT_POINTS.map((shape) => (
          <polygon key={shape.id} points={shape.points} />
        ))}
      </g>
    </svg>
  );
}
