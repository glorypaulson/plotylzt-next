// components/SmoothScrollWrapper.js
import { useEffect, useRef } from 'react';

const SmoothScrollWrapper = ({ children }) => {
  const wrapperRef = useRef(null);

  useEffect(() => {
    // Add smooth scrolling behavior to anchor links
    const handleAnchorClick = (e) => {
      const href = e.target.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div ref={wrapperRef} className="scroll-smooth">
      {children}
    </div>
  );
};

export default SmoothScrollWrapper;
