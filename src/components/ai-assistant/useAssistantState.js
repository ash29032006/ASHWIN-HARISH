import { useState, useEffect } from 'react';

export default function useAssistantState() {
  const [state, setState] = useState('idle');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === 'projects') setState('focused');
            else if (id === 'experience') setState('confident');
            else if (id === 'skills') setState('analytical');
            else setState('idle'); // Default/Hero
          }
        });
      },
      { threshold: 0.5 }
    );

    // Observe specific sections
    const ids = ['projects', 'experience', 'skills'];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Observe Hero section (first section with no ID)
    const hero = document.querySelector('section:not([id])');
    if (hero) observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return state;
}
