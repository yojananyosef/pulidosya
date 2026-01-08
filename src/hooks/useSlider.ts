import { useState, useRef, useEffect } from 'preact/hooks';

export function useSlider(initialPos: number = 50) {
  const [sliderPos, setSliderPos] = useState(initialPos);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent | TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    if (position >= 0 && position <= 100) {
      setSliderPos(position);
    }
  };

  const startDragging = () => setIsDragging(true);
  const stopDragging = () => setIsDragging(false);

  useEffect(() => {
    const handleGlobalUp = () => stopDragging();
    window.addEventListener('mouseup', handleGlobalUp);
    window.addEventListener('touchend', handleGlobalUp);
    
    return () => {
      window.removeEventListener('mouseup', handleGlobalUp);
      window.removeEventListener('touchend', handleGlobalUp);
    };
  }, []);

  return {
    sliderPos,
    containerRef,
    isDragging,
    startDragging,
    handleMove
  };
}
