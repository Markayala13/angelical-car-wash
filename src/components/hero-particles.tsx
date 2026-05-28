"use client";

import { useEffect, useRef } from "react";
import type p5Type from "p5";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  pulse: number;
  pulseSpeed: number;
}

interface Streak {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  width: number;
  life: number;
  maxLife: number;
}

export function HeroParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5Ref = useRef<p5Type | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let instance: p5Type;

    import("p5").then((mod) => {
      const p5 = mod.default;

      instance = new p5((p: p5Type) => {
        const nodes: Node[] = [];
        const streaks: Streak[] = [];
        const NODE_COUNT = 40;
        const CONNECT_DIST = 150;
        const RED = [220, 38, 38];

        p.setup = () => {
          const canvas = p.createCanvas(
            containerRef.current!.offsetWidth,
            containerRef.current!.offsetHeight
          );
          canvas.parent(containerRef.current!);

          for (let i = 0; i < NODE_COUNT; i++) {
            nodes.push({
              x: p.random(p.width),
              y: p.random(p.height),
              vx: p.random(-0.4, 0.4),
              vy: p.random(-0.4, 0.4),
              size: p.random(1.5, 3),
              baseAlpha: p.random(30, 90),
              pulse: p.random(p.TWO_PI),
              pulseSpeed: p.random(0.01, 0.03),
            });
          }
        };

        function spawnStreak() {
          const angle = p.random(-0.3, 0.3) + p.PI * 0.15;
          streaks.push({
            x: p.random(-100, p.width * 0.3),
            y: p.random(-50, p.height * 0.5),
            length: p.random(80, 200),
            speed: p.random(3, 6),
            angle,
            alpha: p.random(15, 40),
            width: p.random(0.5, 1.5),
            life: 0,
            maxLife: p.random(60, 120),
          });
        }

        p.draw = () => {
          p.clear();

          // Spawn light streaks occasionally
          if (p.frameCount % 45 === 0) spawnStreak();

          // Draw light streaks
          for (let i = streaks.length - 1; i >= 0; i--) {
            const s = streaks[i];
            s.x += Math.cos(s.angle) * s.speed;
            s.y += Math.sin(s.angle) * s.speed;
            s.life++;

            const progress = s.life / s.maxLife;
            const fade =
              progress < 0.2
                ? progress / 0.2
                : progress > 0.7
                ? (1 - progress) / 0.3
                : 1;

            const a = s.alpha * fade;
            const ex = s.x + Math.cos(s.angle) * s.length;
            const ey = s.y + Math.sin(s.angle) * s.length;

            // Glow
            p.strokeWeight(s.width + 4);
            p.stroke(RED[0], RED[1], RED[2], a * 0.2);
            p.line(s.x, s.y, ex, ey);

            // Core
            p.strokeWeight(s.width);
            p.stroke(255, 255, 255, a * 0.8);
            p.line(s.x, s.y, ex, ey);

            if (s.life > s.maxLife) streaks.splice(i, 1);
          }

          p.noStroke();

          // Update & draw nodes
          for (const n of nodes) {
            n.x += n.vx;
            n.y += n.vy;
            n.pulse += n.pulseSpeed;

            if (n.x < -10) n.x = p.width + 10;
            if (n.x > p.width + 10) n.x = -10;
            if (n.y < -10) n.y = p.height + 10;
            if (n.y > p.height + 10) n.y = -10;

            const alpha = n.baseAlpha * p.map(p.sin(n.pulse), -1, 1, 0.5, 1);

            // Glow
            p.fill(RED[0], RED[1], RED[2], alpha * 0.15);
            p.circle(n.x, n.y, n.size * 6);

            // Core dot
            p.fill(255, 255, 255, alpha);
            p.circle(n.x, n.y, n.size);
          }

          // Draw connections
          p.strokeWeight(0.5);
          for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
              const dx = nodes[i].x - nodes[j].x;
              const dy = nodes[i].y - nodes[j].y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              if (dist < CONNECT_DIST) {
                const a = p.map(dist, 0, CONNECT_DIST, 35, 0);
                p.stroke(RED[0], RED[1], RED[2], a);
                p.line(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
              }
            }
          }
          p.noStroke();
        };

        p.windowResized = () => {
          if (containerRef.current) {
            p.resizeCanvas(
              containerRef.current.offsetWidth,
              containerRef.current.offsetHeight
            );
          }
        };
      });

      p5Ref.current = instance;
    });

    return () => {
      if (p5Ref.current) {
        p5Ref.current.remove();
        p5Ref.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[2]"
      aria-hidden="true"
    />
  );
}
