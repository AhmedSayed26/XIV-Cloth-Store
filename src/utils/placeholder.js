// Placeholder product images (the photos in the Figma file cannot be bundled).
// Returns an inline SVG data URI so no image files are required.
// Replace `image` in src/data/products.js with real files in /public or /src/assets.
export function placeholder(label = '', bg = '#d9d9d9', fg = '#5e5e5e') {
  const safe = String(label).replace(/[<>&"']/g, '')
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="530" height="628" viewBox="0 0 530 628">` +
    `<rect width="530" height="628" fill="${bg}"/>` +
    `<text x="50%" y="50%" fill="${fg}" font-family="sans-serif" font-size="22" ` +
    `letter-spacing="2" text-anchor="middle" dominant-baseline="middle">${safe.toUpperCase()}</text>` +
    `</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
