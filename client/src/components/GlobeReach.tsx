import { useMemo } from "react";

type City = { name: string; lat: number; lon: number };

const cities: City[] = [
  { name: "San Francisco", lat: 37.8, lon: -122.4 },
  { name: "New York", lat: 40.7, lon: -74 },
  { name: "Toronto", lat: 43.7, lon: -79.4 },
  { name: "Mexico City", lat: 19.4, lon: -99.1 },
  { name: "São Paulo", lat: -23.5, lon: -46.6 },
  { name: "London", lat: 51.5, lon: -0.1 },
  { name: "Paris", lat: 48.9, lon: 2.35 },
  { name: "Berlin", lat: 52.5, lon: 13.4 },
  { name: "Lagos", lat: 6.5, lon: 3.4 },
  { name: "Nairobi", lat: -1.3, lon: 36.8 },
  { name: "Cape Town", lat: -33.9, lon: 18.4 },
  { name: "Dubai", lat: 25.2, lon: 55.3 },
  { name: "Mumbai", lat: 19, lon: 72.9 },
  { name: "Singapore", lat: 1.35, lon: 103.8 },
  { name: "Sydney", lat: -33.9, lon: 151.2 },
];

const SIZE = 420;
const CENTER = SIZE / 2;
const RADIUS = SIZE * 0.4;
const ROTATION = 18; // bring Africa and Europe toward the viewer
const TILT = 12;

function project(lat: number, lon: number) {
  const phi = (lat * Math.PI) / 180;
  const lambda = ((lon - ROTATION) * Math.PI) / 180;
  const x = Math.cos(phi) * Math.sin(lambda);
  const y = Math.sin(phi);
  const z = Math.cos(phi) * Math.cos(lambda);
  const tilt = (TILT * Math.PI) / 180;
  const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
  const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
  return { x, y: y2, z: z2 };
}

function toXY(p: { x: number; y: number }) {
  return { x: CENTER + p.x * RADIUS, y: CENTER - p.y * RADIUS };
}

export default function GlobeReach() {
  const dots = useMemo(() => {
    const out: { x: number; y: number; r: number; o: number }[] = [];
    for (let lat = -70; lat <= 77; lat += 7) {
      for (let lon = -180; lon < 180; lon += 7) {
        const p = project(lat, lon);
        if (p.z <= 0) continue;
        const { x, y } = toXY(p);
        out.push({ x, y, r: 1.1 + p.z * 1.0, o: 0.12 + p.z * 0.55 });
      }
    }
    return out;
  }, []);

  const pins = useMemo(
    () =>
      cities
        .map((city) => {
          const p = project(city.lat, city.lon);
          return { ...city, ...toXY(p), z: p.z };
        })
        .filter((pin) => pin.z > 0.1),
    [],
  );

  const arcs = useMemo(() => {
    const byName = new Map(pins.map((pin) => [pin.name, pin]));
    const pairs: [string, string][] = [
      ["New York", "London"],
      ["Nairobi", "London"],
      ["Singapore", "Dubai"],
      ["Mexico City", "New York"],
      ["Cape Town", "Nairobi"],
      ["Mumbai", "Singapore"],
    ];
    const out: { d: string; key: string }[] = [];
    for (const [from, to] of pairs) {
      const a = byName.get(from);
      const b = byName.get(to);
      if (!a || !b) continue;
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      const dx = midX - CENTER;
      const dy = midY - CENTER;
      const cx = CENTER + dx * 1.3;
      const cy = CENTER + dy * 1.3;
      out.push({
        d: `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
        key: `${from}-${to}`,
      });
    }
    return out;
  }, [pins]);

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="h-auto w-full"
      role="img"
      aria-label="Dotted globe marking member cities across six continents"
    >
      <defs>
        <radialGradient id="globeGlow" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#17687c" stopOpacity="0.3" />
          <stop offset="68%" stopColor="#0b3d4b" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#0b3d4b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={CENTER} cy={CENTER} r={RADIUS + 14} fill="url(#globeGlow)" />
      <circle
        cx={CENTER}
        cy={CENTER}
        r={RADIUS}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeOpacity="0.12"
        strokeWidth="1"
      />

      <g>
        {dots.map((dot, index) => (
          <circle
            key={index}
            cx={dot.x}
            cy={dot.y}
            r={dot.r}
            fill="hsl(var(--primary))"
            opacity={dot.o}
          />
        ))}
      </g>

      {arcs.map((arc) => (
        <path
          key={arc.key}
          d={arc.d}
          fill="none"
          stroke="#e8593f"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="3 6"
          className="globe-arc"
        />
      ))}

      {pins.map((pin, index) => (
        <g key={pin.name}>
          <circle
            cx={pin.x}
            cy={pin.y}
            r="9"
            fill="#e8593f"
            opacity="0.16"
            className="globe-ping"
            style={{ animationDelay: `${index * 0.32}s` }}
          />
          <circle cx={pin.x} cy={pin.y} r="3.2" fill="#e8593f" />
          <circle cx={pin.x} cy={pin.y} r="1.2" fill="#fff" opacity="0.85" />
        </g>
      ))}
    </svg>
  );
}
