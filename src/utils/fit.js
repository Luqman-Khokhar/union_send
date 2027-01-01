/** Font size that keeps one line of text inside `width`, and never goes above `size`. Money and names shrink; they are not cut off. */
export const fit = (text, width, size = '1em') => ({
  fontSize: `min(${size}, calc((${width}) / ${(Math.max(1, text.length) * 0.56).toFixed(2)}))`,
});
