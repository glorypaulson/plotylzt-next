// hooks/useScrollLock.js
import { useEffect, useRef, useState } from 'react';

export const useScrollLock = () => {
  const [isLocked, setIsLocked] = useState(false);
  const lockedElementRef = useRef(null);
  const originalScrollY = useRef(0);

  useEffect(() => {
    if (isLocked) {
      // Store current scroll position
      originalScrollY.current = window.scrollY;
      
      // Prevent scrolling on body
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${originalScrollY.current}px`;
      document.body.style.width = '100%';
    } else {
      // Restore scrolling
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      
      // Restore scroll position
      window.scrollTo(0, originalScrollY.current);
    }

    return () => {
      // Cleanup on unmount
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [isLocked]);

  return { isLocked, setIsLocked, lockedElementRef };
};
