export const colorOptions = {
  page:   ['#e3f5ee', '#f5e9de', '#ffffff', '#7d97f7', '#e8679a', '#56c0f2'],
  widget: ['#ffffff', '#ee6a5b', '#7d97f7', '#e8679a', '#82d5f2', '#66e0b0', '#aecbe8'],
  text:   ['#17282b', '#1e1a78', '#3d0fbf', '#a01c96', '#ffffff', '#cff7e6'],
}

export const finishOptions = {
  white: 'White', tint: 'Tint', border: 'Border', color: 'Color', line: 'Light line',
}

// Text widgets take a deeper shade of the page theme. Looked up by page color;
// any other page color falls back to the widget color.
export const noteTints = { '#e3f5ee': '#bcebdf', '#f5e9de': '#efbca0' }

export const headingFonts = {
  Kufam: "'Kufam', 'Inter', system-ui, sans-serif",
  Inter: "'Inter', system-ui, sans-serif",
  Georgia: 'Georgia, serif',
  Mono: 'ui-monospace, monospace',
}
export const bodyFonts = {
  Inter: "'Inter', system-ui, sans-serif",
  System: 'system-ui, sans-serif',
  Georgia: 'Georgia, serif',
  Mono: 'ui-monospace, monospace',
}

export const headingSizes = { sm: '1.1rem', md: '1.4rem', lg: '1.8rem' }
export const bodySizes = { sm: '0.875rem', md: '1rem', lg: '1.125rem' }
export const weights = { normal: 400, semibold: 600, bold: 700 }

export const toRgba = (hex, opacity) => {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${opacity})`
}

// One place that decides how a widget looks. Opacity only touches the background alpha,
// so the text inside never fades (CSS opacity would fade it).


const INK = '#1f3537'
const WHITE = '#fbfffd'

export const widgetSurface = ({ widgetFinish, widgetColor, widgetOpacity, textColor }) => {
  const finishes = {
    white:  { bg: toRgba(WHITE, widgetOpacity), under: WHITE, border: `2px solid ${INK}`, shadow: true },
    tint:   { bg: toRgba(widgetColor, 0.3 * widgetOpacity), under: WHITE, border: `2px solid ${INK}`, shadow: true },
    border: { bg: toRgba(WHITE, widgetOpacity), under: WHITE, border: `3px solid ${INK}`, shadow: false },
    color:  { bg: toRgba(widgetColor, widgetOpacity), under: widgetColor, border: `2px solid ${INK}`, shadow: true },
    line:   { bg: toRgba('#ffffff', 0.4 * widgetOpacity), under: WHITE, border: '1px solid rgba(31, 53, 55, 0.4)', shadow: false },
  }
  const f = finishes[widgetFinish] ?? finishes.color
  return {
    backgroundColor: f.bg,
    border: f.border,
    boxShadow: f.shadow ? '3px 3px 0 rgba(31, 53, 55, 0.35)' : 'none',
    color: textColor,
  }
}