// components/ParticlesHero.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import {
  type Container,
  type ISourceOptions,
  MoveDirection,
  OutMode,
} from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";


export default function ParticlesHero() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: Container): Promise<void> => {
    console.log(container);
  };

  const options: ISourceOptions = useMemo(
    () => ({
      background: {
        color: { value: "transparent" },
      },
      fullScreen: {
        enable: false,
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: { 
            enable: true, 
            mode: "push" 
          },
          onHover: { 
            enable: true, 
            mode: ["grab", "bubble"] 
          },
        },
        modes: {
          push: { 
            quantity: 3 
          },
          grab: {
            distance: 200,
            links: {
              opacity: 0.8,
              color: "#00d4ff"
            }
          },
          bubble: {
            distance: 250,
            size: 8,
            duration: 2,
            opacity: 0.8
          },
          repulse: { 
            distance: 150, 
            duration: 0.4 
          },
        },
      },
      particles: {
        color: { 
          value: ["#00d4ff", "#0ea5e9", "#06b6d4", "#ffffff"] 
        },
        links: {
          color: "#00d4ff",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
          triangles: {
            enable: true,
            opacity: 0.05
          }
        },
        move: {
          direction: MoveDirection.none,
          enable: true,
          outModes: { default: OutMode.bounce },
          speed: { min: 0.5, max: 1.5 },
          attract: {
            enable: true,
            rotate: {
              x: 600,
              y: 1200
            }
          },
          straight: false,
          random: true,
        },
        number: {
          density: { 
            enable: true, 
            area: 800 
          },
          value: 80,
        },
        opacity: { 
          value: { min: 0.3, max: 0.7 },
          animation: {
            enable: true,
            speed: 0.5,
            sync: false
          }
        },
        shape: { 
          type: ["circle", "triangle", "edge"] 
        },
        size: { 
          value: { min: 1, max: 5 },
          animation: {
            enable: true,
            speed: 2,
            sync: false
          }
        },
        twinkle: {
          particles: {
            enable: true,
            frequency: 0.05,
            opacity: 1
          }
        },
      },
      detectRetina: true,
    }),
    []
  );

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      particlesLoaded={particlesLoaded}
      options={options}
      className="absolute inset-0"
    />
  );
}