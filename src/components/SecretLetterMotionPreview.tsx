import React, { useEffect, useRef } from 'react';
import { drawSecretLetterAnimation, SecretLetterIndex } from '../utils/secretLetterCanvas';

interface SecretLetterMotionPreviewProps {
  letterIndex: SecretLetterIndex;
  className?: string;
}

export const SecretLetterMotionPreview: React.FC<SecretLetterMotionPreviewProps> = ({
  letterIndex,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const t = (now - start) / 1000;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          drawSecretLetterAnimation(ctx, letterIndex, 0, 0, canvas.width, canvas.height, t);
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [letterIndex]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={450}
      aria-label={`Video minh họa động Mật Thư ${letterIndex + 1}`}
      className={`w-full aspect-[4/3] block ${className}`}
    />
  );
};
