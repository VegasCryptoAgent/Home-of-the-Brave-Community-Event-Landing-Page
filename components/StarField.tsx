import React, { useEffect, useRef } from 'react';

const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const stars: { x: number; y: number; size: number; speed: number; opacity: number }[] = [];
    const numStars = 200;

    // Initialize stars
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random(),
      });
    }

    // Shooting star variables
    let shootingStar: { x: number; y: number; length: number; speed: number; angle: number; active: boolean } | null = null;
    let nextShootingStarTime = Date.now() + 2000;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw static stars
      ctx.fillStyle = '#ffffff';
      stars.forEach((star) => {
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        star.y -= star.speed;
        if (star.y < 0) {
          star.y = height;
          star.x = Math.random() * width;
        }
      });

      // Handle Shooting Star
      if (!shootingStar && Date.now() > nextShootingStarTime) {
         if (Math.random() < 0.1) { // 10% chance per frame when time is up
            shootingStar = {
               x: Math.random() * width,
               y: Math.random() * (height / 2),
               length: Math.random() * 80 + 50,
               speed: Math.random() * 10 + 10,
               angle: Math.PI / 4, // 45 degrees
               active: true
            };
            nextShootingStarTime = Date.now() + Math.random() * 4000 + 2000;
         }
      }

      if (shootingStar && shootingStar.active) {
         ctx.globalAlpha = 1;
         const tailX = shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length;
         const tailY = shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.length;

         const gradient = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
         gradient.addColorStop(0, 'rgba(255,255,255,1)');
         gradient.addColorStop(1, 'rgba(255,255,255,0)');

         ctx.strokeStyle = gradient;
         ctx.lineWidth = 2;
         ctx.beginPath();
         ctx.moveTo(shootingStar.x, shootingStar.y);
         ctx.lineTo(tailX, tailY);
         ctx.stroke();

         shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
         shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;

         // Deactivate if off screen
         if (shootingStar.x > width + 100 || shootingStar.y > height + 100) {
            shootingStar = null;
         }
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40" />;
};

export default StarField;