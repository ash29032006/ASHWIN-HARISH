import { useState, useEffect } from 'react';

export default function useCursorTracking() {
  const [mouseData, setMouseData] = useState({ x: 0, y: 0, isNear: false });

  useEffect(() => {
    const handleMouseMove = (event) => {
      // Normalize to -1 to 1
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      
      // Calculate approximate proximity to the center of the screen
      // where the assistant is now positioned
      const distance = Math.sqrt(x * x + y * y);
      const isNear = distance < 0.6; // Attentive when within central 60% relative radials

      setMouseData({ x, y, isNear });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mouseData;
}
