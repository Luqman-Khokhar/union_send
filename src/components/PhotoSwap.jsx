import React, { useEffect, useState } from 'react';
import { prefersCalm } from '../hooks/useMotion';

/** Shows one photograph; when the source changes, the new one wipes over the old once it has loaded. */
export default function PhotoSwap({ src, focus, alt = '' }) {
  const [stack, setStack] = useState([{ id: 0, src, focus, ready: true }]);

  // Every change gets its own <img>, even for a photo already in the stack, so each one loads and wipes in on its own.
  useEffect(() => {
    setStack((photos) => {
      const top = photos[photos.length - 1];
      if (top.src === src) return photos;
      return [photos[0], ...photos.slice(1).slice(-2), { id: top.id + 1, src, focus, ready: false }];
    });
  }, [src, focus]);

  const markReady = (id) => setStack((photos) => photos.map((photo) => (photo.id === id ? { ...photo, ready: true } : photo)));
  const dropUnder = (id) => setStack((photos) => photos.slice(Math.max(0, photos.findIndex((photo) => photo.id === id))));

  return stack.map((photo, index) => (
    <img
      key={photo.id}
      src={photo.src}
      alt={index === stack.length - 1 ? alt : ''}
      decoding="async"
      style={{ objectPosition: photo.focus }}
      className={index === 0 ? '' : `swap-top ${photo.ready ? 'is-ready' : ''}`}
      onLoad={() => {
        if (prefersCalm()) dropUnder(photo.id);
        else markReady(photo.id);
      }}
      onAnimationEnd={() => dropUnder(photo.id)}
    />
  ));
}
