import React from 'react';

/** A section heading that rises from behind its own baseline when it enters the screen. */
export default function Title({ id, className = 'head', style, children }) {
  return (
    <h2 id={id} data-reveal="title" className={className} style={style}>
      <span className="block">{children}</span>
    </h2>
  );
}
