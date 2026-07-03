import React, { useEffect, useState } from 'react';

/**
 * PageTransition — wraps each screen to animate it in.
 * direction: 'forward' (slide from right) | 'back' (slide from left) | 'fade'
 */
function PageTransition({ children, transitionKey, direction = 'forward' }) {
  const [phase, setPhase] = useState('entering');

  useEffect(() => {
    setPhase('entering');
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase('entered'));
    });
    return () => cancelAnimationFrame(t);
  }, [transitionKey]);

  const enterFrom =
    direction === 'back'
      ? 'translate-x-[-30px] opacity-0'
      : direction === 'fade'
      ? 'opacity-0 scale-[0.98]'
      : 'translate-x-[30px] opacity-0';

  return (
    <div
      className={`w-full transition-all duration-300 ease-out ${
        phase === 'entering' ? enterFrom : 'translate-x-0 opacity-100 scale-100'
      }`}
    >
      {children}
    </div>
  );
}

export default PageTransition;
