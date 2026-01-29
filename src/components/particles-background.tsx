'use client';

import { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

type Particle = {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
};

const ParticlesBackground = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles();
    };

    const createParticles = () => {
      particles = [];
      const particleCount = Math.floor(canvas.width / 15);
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: Math.random() * 4 + 1,
          length: Math.random() * 30 + 10,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    };

    const animate = () => {
      // Dark blue, semi-transparent background for a trailing effect
      ctx.fillStyle = 'rgba(10, 25, 47, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.lineWidth = 1.5;

      particles.forEach((p) => {
        p.y += p.speed;

        if (p.y > canvas.height) {
          p.y = 0 - p.length;
          p.x = Math.random() * canvas.width;
          p.speed = Math.random() * 4 + 1;
        }

        const gradient = ctx.createLinearGradient(p.x, p.y - p.length, p.x, p.y);
        gradient.addColorStop(0, `hsla(210, 100%, 80%, 0)`);
        gradient.addColorStop(0.7, `hsla(210, 100%, 60%, ${p.opacity})`);
        gradient.addColorStop(1, `hsla(210, 100%, 70%, ${p.opacity * 1.5})`);

        ctx.strokeStyle = gradient;

        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.length);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    
    resizeCanvas();
    // Set initial background
    if(ctx) {
        ctx.fillStyle = '#0a192f'; // solid dark blue
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className={cn("h-full w-full", className)} />;
};

export default ParticlesBackground;
