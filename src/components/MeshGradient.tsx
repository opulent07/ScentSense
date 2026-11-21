interface Props {
  colors: [string, string, string];
  className?: string;
}

import { meshGradientCss } from "@/lib/meshGradient";

export default function MeshGradient({ colors, className = "" }: Props) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="mesh-anim absolute inset-[-10%]"
        style={{ background: meshGradientCss(colors) }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: meshGradientCss(colors),
          opacity: 0.85,
        }}
      />
    </div>
  );
}
