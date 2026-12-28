import { useEffect, useRef, useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

/**
 * Drop-in replacement for <img>.
 * - Lazy loading: the picture is only downloaded when the visitor scrolls near it.
 * - Fades in smoothly once loaded, instead of popping in half-drawn.
 * - Your existing className (rounded, object-cover, hover effects...) works as before.
 *
 * Swap:   <img src="/assets/x.jpg" className="..." />
 * for:    <FadeImage src="/assets/x.jpg" className="..." />
 *
 * For images at the very top of a page (profile picture), add priority:
 *         <FadeImage src="/assets/ProfilePic.jpg" priority className="..." />
 */
type Props = ImgHTMLAttributes<HTMLImageElement> & {
  priority?: boolean;
};

export default function FadeImage({ priority = false, style, onLoad, onError, ...rest }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [settled, setSettled] = useState(false);

  // Cached images can finish loading before React attaches onLoad.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  // After the fade-in is over, drop our inline styles so your own hover
  // transitions (scale, etc.) run at the speed you set in your classes.
  useEffect(() => {
    if (!loaded) return;
    const t = window.setTimeout(() => setSettled(true), 600);
    return () => window.clearTimeout(t);
  }, [loaded]);

  return (
    <img
      {...rest}
      ref={ref}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true); // let the browser's own fallback / alt text show
        onError?.(e);
      }}
      style={
        settled
          ? style
          : {
              ...style,
              // Hidden while loading, then fades in. Your own classes take over afterwards.
              opacity: loaded ? style?.opacity : 0,
              transitionProperty: 'opacity',
              transitionDuration: '500ms',
            }
      }
    />
  );
}