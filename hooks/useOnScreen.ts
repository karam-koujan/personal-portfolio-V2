import { useCallback, useEffect, useRef, useState } from "react";

export const useOnScreen = (
  options: IntersectionObserverInit
): [boolean, (node: HTMLElement | null) => void] => {
  const nodeRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { root, rootMargin, threshold } = options;

  const ref = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node;
  }, []);

  useEffect(() => {
    const element = nodeRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { root, rootMargin, threshold }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [root, rootMargin, threshold]);

  return [isVisible, ref];
};
