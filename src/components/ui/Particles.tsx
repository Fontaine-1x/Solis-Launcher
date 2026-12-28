import { useState, type CSSProperties } from "react";

const DURATION = 15;

const random = (min: number, max: number) => min + Math.random() * (max - min);

const createParticles = (count: number) =>
  Array.from({ length: count }, (_, index) => {
    const size = random(22, 58);
    const from = random(0, 360);
    const direction = Math.random() < 0.5 ? 1 : -1;

    return {
      width: size,
      height: size,
      left: `${((index + random(0.1, 0.7)) / count) * 100}%`,
      animation: `particle-fall ${DURATION}s linear ${-random(0, DURATION)}s infinite`,
      "--from": `${from}deg`,
      "--to": `${from + direction * random(120, 300)}deg`,
      "--peak": random(0.12, 0.2),
    } as CSSProperties;
  });

const Particles = ({ count = 18 }: { count?: number }) => {
  const [particles] = useState(() => createParticles(count));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((style, index) => (
        <img
          key={index}
          src="/icon.png"
          alt=""
          className="absolute top-0 opacity-0"
          style={style}
        />
      ))}
    </div>
  );
};

export default Particles;
