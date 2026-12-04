/**
 * The Link in Bio page as one self-contained HTML string.
 *
 * `renderLinkPageHtml` is used by BOTH the public /links route AND the builder's live
 * preview (`<iframe srcDoc={...}>`), so preview == production by construction. It must
 * stay import-clean: only pure helpers from link-page-types (no server-only imports,
 * no 'use client' modules), or the client bundle breaks when the builder imports it.
 *
 * §0 brand knobs (Momentify): navy ground #061341, cyan #0CF4DF accent, Inter
 * via Google Fonts, the Momentify white logo. Other engines swap these.
 */

import {
  clampLogoSize,
  escapeHtml,
  normalizeUrl,
  relativeLuminance,
  SOCIAL_IDS,
  type LinkButton,
  type LinkIcon,
  type LinkPageConfig,
  type SocialId,
} from './link-page-types'

const GROUND = '#061341'
const DEFAULT_ACCENT = '#0CF4DF'
const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
// Optical-centering nudge for the built-in lockup only (not custom logos). '0' here:
// Momentify's solid mark balances the wordmark, so the lockup is centered as-is.
const LOGO_OPTICAL_DX = '0' // lockup is left-aligned in the top bar now, so no centering nudge

/** Hand-written single-path social glyphs (no icon library — keeps the string pure). */
const SOCIAL_SVG: Record<SocialId, string> = {
  instagram:
    '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/>',
  x: '<path d="M4 3l7 9-7.5 9H6l5.2-6.3L16 21h4l-7.4-9.6L19.4 3H17l-4.8 5.8L8 3H4z" fill="currentColor" stroke="none"/>',
  facebook:
    '<path d="M14 8.5V6.8c0-.8.3-1.3 1.4-1.3H17V2.2c-.5-.1-1.5-.2-2.6-.2-2.6 0-4.2 1.5-4.2 4.3v2.2H7.5V12H10.2v10h3.3V12h2.6l.5-3.5H14z" fill="currentColor" stroke="none"/>',
  linkedin:
    '<rect x="2.5" y="2.5" width="19" height="19" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4" fill="none"/>',
  youtube:
    '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/>',
  website:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.4 3 14.6 0 18M12 3c-3 3.4-3 14.6 0 18"/>',
}

/** Tile icons, drawn on the same 24px stroke grid as the socials. */
const LINK_ICON_SVG: Record<LinkIcon, string> = {
  link: '<path d="M7 17L17 7M9 7h8v8"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  booth: '<path d="M3 9l1.5-5h15L21 9M4.5 9v11h15V9M9.5 20v-6h5v6M3 9h18"/>',
  truck: '<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  ticket: '<path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z"/><path d="M13 6v12" stroke-dasharray="2 2.5"/>',
  hire: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M15.5 11l2 2 4-4"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8.5 7.5h2M13.5 7.5h2M8.5 11.5h2M13.5 11.5h2M10 21v-4h4v4"/>',
  gauge: '<path d="M4 17a8 8 0 1116 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.3" fill="currentColor"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  doc: '<path d="M6 2.5h8l4.5 4.5v14.5H6z"/><path d="M14 2.5V7h4.5M9 12h6M9 15.5h6"/>',
}

function linkIcon(id: LinkIcon | undefined, size: number): string {
  const d = LINK_ICON_SVG[id && LINK_ICON_SVG[id] ? id : 'link']
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
}

function socialIcon(id: SocialId): string {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL_SVG[id]}</svg>`
}

/** filled button: navy ink on light fills, white on dark — luminance-decided. */
function inkFor(fill: string): string {
  return relativeLuminance(fill) > 0.55 ? '#0b1020' : '#ffffff'
}

/** Icon-chip fill: the link's pillar colour for 'filled', translucent for glass/ghost. */
function chipStyle(link: LinkButton, accent: string): string {
  if (link.style === 'filled') {
    const fill = link.color || accent
    return `background:${escapeHtml(fill)};color:${inkFor(fill)}`
  }
  return 'background:rgba(255,255,255,0.08);color:#fff;border:1px solid rgba(255,255,255,0.14)'
}

/** Featured link: the wide gradient card at the top. */
function featuredCard(link: LinkButton, hrefBase: string): string {
  const href = `${hrefBase}/${encodeURIComponent(link.id)}`
  const note = link.note ? `<span class="t-note">${escapeHtml(link.note)}</span>` : ''
  return `<a class="card demo" href="${href}"><span class="chip chip-grad">${linkIcon(link.icon || 'calendar', 18)}</span><span class="t-tx"><b>${escapeHtml(link.label || 'Link')}</b>${note}</span><span class="go">${linkIcon('link', 16)}</span></a>`
}

/** Grid tile: icon chip, title, one line. */
function tileHtml(link: LinkButton, accent: string, hrefBase: string, wide: boolean): string {
  const href = `${hrefBase}/${encodeURIComponent(link.id)}`
  const note = link.note ? `<span class="t-note">${escapeHtml(link.note)}</span>` : ''
  return `<a class="card tile${wide ? ' wide' : ''}" href="${href}"><span class="chip" style="${chipStyle(link, accent)}">${linkIcon(link.icon, 16)}</span><span class="t-tx"><b>${escapeHtml(link.label || 'Link')}</b>${note}</span><span class="go">${linkIcon('link', 13)}</span></a>`
}

/** Non-featured links grouped by section, in order of first appearance. */
function sectionsHtml(links: LinkButton[], accent: string, hrefBase: string): string {
  const order: string[] = []
  const groups = new Map<string, LinkButton[]>()
  for (const l of links) {
    const key = (l.section || '').trim()
    if (!groups.has(key)) { groups.set(key, []); order.push(key) }
    groups.get(key)!.push(l)
  }
  return order
    .map((key) => {
      const items = groups.get(key)!
      const odd = items.length % 2 === 1
      const tiles = items.map((l, i) => tileHtml(l, accent, hrefBase, odd && i === items.length - 1)).join('')
      const label = key ? `<div class="lab">${escapeHtml(key)}</div>` : ''
      return `${label}<div class="grid">${tiles}</div>`
    })
    .join('')
}

/** Headline with one phrase drawn in the brand text gradient. */
function headlineHtml(headline: string, highlight?: string): string {
  const safe = escapeHtml(headline)
  const hl = (highlight || '').trim()
  if (!hl) return safe
  const at = headline.indexOf(hl)
  if (at < 0) return safe
  return `${escapeHtml(headline.slice(0, at))}<em>${escapeHtml(hl)}</em>${escapeHtml(headline.slice(at + hl.length))}`
}

function backgroundLayer(config: LinkPageConfig, accent: string): string {
  if (!config.background?.enabled || !config.background.url) return ''
  const url = escapeHtml(normalizeUrl(config.background.url))
  void accent
  const scrim = 'linear-gradient(180deg, rgba(6,19,65,0.30) 0%, rgba(6,19,65,0.12) 35%, rgba(6,19,65,0.55) 100%)'
  return (
    `<video class="bgv" autoplay muted loop playsinline preload="metadata"><source src="${url}"></video>` +
    `<div class="bgscrim" style="background:${scrim}"></div>`
  )
}

function featuredEmbed(config: LinkPageConfig): string {
  const f = config.featured
  if (!f?.enabled || !f.url) return ''
  const url = escapeHtml(normalizeUrl(f.url))
  if (f.kind === 'video') {
    return `<div class="feat"><video controls playsinline preload="metadata"><source src="${url}"></video></div>`
  }
  return `<div class="feat"><img src="${url}" alt="${escapeHtml(f.name || '')}" loading="lazy"></div>`
}

/** The real Momentify logo (mark + wordmark), inlined (public/Momentify-Logo_White.svg)
 * so the OG screenshot is self-contained. All-white for the navy hub. */
function logoMark(_accent: string, height: number): string {
  return (
    `<svg class="logo" viewBox="0 0 665 137" style="height:${height}px;width:auto;display:block;transform:translateX(${LOGO_OPTICAL_DX})" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Momentify">` +
    `<path d="M18.1 94.945L52.9693 9.30142C54.5558 5.4049 59.761 4.67828 62.3539 7.9914L89.2188 40.2078C91.0252 42.5161 90.6939 45.8374 88.467 47.7433L26.7328 101.171C22.3709 104.904 15.935 100.263 18.1 94.945Z" fill="white"/>` +
    `<path d="M144.078 104.749L118.647 74.4723C117.414 72.8031 115.107 71.7273 112.772 72.8031L60.3303 98.7056C54.5564 101.365 49.649 93.7043 54.4786 89.571L148.324 9.25522C152.167 5.96628 158.034 9.20015 157.304 14.2055L153.863 102.234C153.162 107.043 147.011 108.624 144.078 104.749Z" fill="white"/>` +
    `<path d="M616.24 113.177C615.282 113.177 614.337 113.082 613.405 112.892L614.686 103.78C615.617 103.97 616.563 104.065 617.521 104.065C618.927 104.065 620.126 103.717 621.118 103.021C622.102 102.388 623.088 101.281 624.077 99.6986C625.066 98.1167 626.268 95.9336 627.681 93.1494L613.186 42.8442H624.687L634.746 81.7596L654.209 42.8442H664.944L638.225 93.1494C635.714 97.8319 633.418 101.66 631.339 104.634C629.26 107.608 627.072 109.76 624.777 111.088C622.473 112.481 619.627 113.177 616.24 113.177Z" fill="white"/>` +
    `<path d="M580.739 93.1493L586.555 51.7661H579.845L581.099 42.8441H587.809L588.009 41.4204C588.48 38.0667 589.414 35.2825 590.812 33.0678C592.282 30.7898 594.344 29.0814 596.996 27.9424C599.648 26.8034 602.955 26.2339 606.916 26.2339C607.875 26.2339 608.957 26.2655 610.162 26.3288C611.376 26.3288 612.677 26.3921 614.065 26.5186L612.784 35.6305C611.844 35.504 610.798 35.4407 609.648 35.4407C608.571 35.3774 607.553 35.3458 606.594 35.3458C603.911 35.3458 601.954 35.852 600.726 36.8644C599.57 37.8136 598.823 39.4904 598.485 41.8949L598.352 42.8441H610.812L609.558 51.7661H597.098L591.282 93.1493H580.739Z" fill="white"/>` +
    `<path d="M556.821 93.1491L563.891 42.8439H574.435L567.365 93.1491H556.821ZM569.963 37.149C567.983 37.149 566.438 36.5479 565.329 35.3456C564.292 34.0801 563.912 32.4665 564.188 30.5049C564.464 28.5433 565.293 26.9614 566.676 25.7591C568.132 24.4936 569.85 23.8608 571.831 23.8608C573.812 23.8608 575.32 24.4936 576.357 25.7591C577.466 26.9614 577.882 28.5433 577.607 30.5049C577.331 32.4665 576.465 34.0801 575.009 35.3456C573.626 36.5479 571.944 37.149 569.963 37.149Z" fill="white"/>` +
    `<path d="M540.904 93.6232C537.07 93.6232 534.014 93.0854 531.737 92.0097C529.524 90.934 528.003 89.2571 527.173 86.9792C526.415 84.6379 526.295 81.6323 526.81 77.9622L530.492 51.7655H523.304L524.557 42.8435H531.746L533.347 31.4536H543.89L542.289 42.8435H555.229L553.975 51.7655H541.035L537.554 76.5385C537.136 79.5125 537.386 81.6006 538.303 82.8029C539.293 83.9419 541.385 84.5114 544.58 84.5114C546.497 84.5114 548.428 84.4164 550.371 84.2266L549.117 93.1487C547.886 93.2752 546.626 93.3701 545.339 93.4334C544.044 93.56 542.565 93.6232 540.904 93.6232Z" fill="white"/>` +
    `<path d="M467.119 93.1495L474.189 42.8444H483.966L482.778 51.2918C484.348 48.7608 486.64 46.5461 489.655 44.6478C492.669 42.7494 496.349 41.8003 500.694 41.8003C506.892 41.8003 511.321 43.4771 513.981 46.8308C516.65 50.1212 517.535 54.9619 516.637 61.3529L512.168 93.1495H501.625L505.76 63.7258C506.356 59.4862 505.91 56.2907 504.423 54.1393C502.937 51.9879 500.148 50.9122 496.059 50.9122C493.12 50.9122 490.634 51.5449 488.604 52.8105C486.645 54.0127 485.081 55.5947 483.911 57.5563C482.813 59.4546 482.109 61.5111 481.798 63.7258L477.663 93.1495H467.119Z" fill="white"/>` +
    `<path d="M437.253 94.1936C432.781 94.1936 428.788 93.2761 425.276 91.4411C421.773 89.5428 419.138 86.6953 417.371 82.8987C415.604 79.1021 415.13 74.293 415.948 68.4715L416.215 66.5732C416.997 61.0049 418.733 56.3856 421.421 52.7156C424.173 49.0455 427.495 46.3246 431.386 44.5528C435.286 42.7178 439.377 41.8003 443.658 41.8003C451.39 41.8003 457.012 43.8568 460.523 47.9698C464.099 52.0828 465.348 57.9676 464.272 65.6241L463.525 70.9393H426.336C425.984 74.3563 426.332 77.1088 427.38 79.197C428.428 81.2851 429.94 82.8038 431.916 83.7529C433.9 84.6388 436.106 85.0817 438.534 85.0817C442.176 85.0817 444.908 84.5122 446.73 83.3733C448.615 82.2343 450.006 80.7473 450.903 78.9122H461.446C459.721 83.9111 456.664 87.7077 452.273 90.3021C447.947 92.8964 442.94 94.1936 437.253 94.1936ZM442.857 50.9122C440.493 50.9122 438.23 51.3235 436.07 52.1461C433.91 52.9687 432.066 54.2659 430.539 56.0376C429.012 57.8094 427.976 60.1822 427.43 63.1563H454.076C454.456 59.9924 454.196 57.5246 453.295 55.7529C452.394 53.9811 451.034 52.7472 449.215 52.0512C447.404 51.2918 445.285 50.9122 442.857 50.9122Z" fill="white"/>` +
    `<path d="M335.324 93.1495L342.394 42.8444H352.17L350.97 51.3868C352.485 48.7924 354.653 46.5461 357.476 44.6478C360.299 42.7494 363.372 41.8003 366.694 41.8003C370.912 41.8003 374.078 42.6862 376.193 44.4579C378.308 46.2297 379.613 48.5393 380.108 51.3868C381.977 48.5393 384.347 46.2297 387.216 44.4579C390.148 42.6862 393.372 41.8003 396.886 41.8003C402.19 41.8003 406.062 43.3506 408.501 46.4511C410.941 49.5517 411.703 54.3608 410.787 60.8783L406.252 93.1495H395.708L399.91 63.2512C400.542 58.7585 400.124 55.5947 398.656 53.7596C397.262 51.8613 395.127 50.9122 392.251 50.9122C389.951 50.9122 387.958 51.45 386.274 52.5257C384.662 53.5382 383.339 54.9935 382.305 56.8918C381.281 58.7269 380.599 60.8467 380.261 63.2512L376.059 93.1495H365.516L369.718 63.2512C370.349 58.7585 369.931 55.5947 368.464 53.7596C367.069 51.8613 364.934 50.9122 362.059 50.9122C359.759 50.9122 357.766 51.45 356.081 52.5257C354.469 53.5382 353.147 54.9935 352.113 56.8918C351.088 58.7269 350.407 60.8467 350.069 63.2512L345.867 93.1495H335.324Z" fill="white"/>` +
    `<path d="M303.584 94.1936C298.919 94.1936 294.835 93.2445 291.332 91.3462C287.837 89.3846 285.239 86.5055 283.536 82.7089C281.906 78.849 281.486 74.1032 282.278 68.4715L282.545 66.5732C283.292 61.258 285.009 56.7653 287.698 53.0952C290.459 49.3619 293.858 46.5461 297.895 44.6478C301.932 42.7494 306.282 41.8003 310.947 41.8003C315.675 41.8003 319.759 42.7494 323.199 44.6478C326.702 46.5461 329.277 49.3619 330.925 53.0952C332.646 56.7653 333.133 61.258 332.386 66.5732L332.119 68.4715C331.328 74.1032 329.542 78.849 326.763 82.7089C324.057 86.5055 320.681 89.3846 316.636 91.3462C312.663 93.2445 308.312 94.1936 303.584 94.1936ZM304.864 85.0817C307.292 85.0817 309.673 84.5122 312.005 83.3733C314.338 82.2343 316.344 80.4625 318.024 78.058C319.713 75.5902 320.833 72.3947 321.384 68.4715L321.651 66.5732C322.158 62.9664 321.9 60.0241 320.879 57.7461C319.866 55.4048 318.349 53.6964 316.327 52.6207C314.315 51.4817 312.094 50.9122 309.666 50.9122C307.238 50.9122 304.858 51.4817 302.525 52.6207C300.201 53.6964 298.204 55.4048 296.533 57.7461C294.871 60.0241 293.787 62.9664 293.28 66.5732L293.013 68.4715C292.462 72.3947 292.683 75.5902 293.678 78.058C294.682 80.4625 296.191 82.2343 298.203 83.3733C300.216 84.5122 302.436 85.0817 304.864 85.0817Z" fill="white"/>` +
    `<path d="M204.037 93.1493L213.375 26.7085H225.26L241.098 66.0984L268.008 26.7085H279.51L270.172 93.1493H258.67L265.207 46.6407L242.873 79.3866H235.205L222.075 46.6407L215.539 93.1493H204.037Z" fill="white"/>` +
    `</svg>`
  )
}

function hexToRgba(hex: string, alpha: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex ?? '').trim())
  if (!m) return `rgba(240,145,58,${alpha})`
  const n = parseInt(m[1], 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`
}

function beaconScript(): string {
  // One 'view' beacon; reuse KINECT's page-tracking visitor-id key (pvn_vid). No
  // dwell-time events — clicks are the engagement metric on a link hub.
  return `<script>(function(){var v;try{v=localStorage.getItem("pvn_vid")||Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("pvn_vid",v)}catch(e){v="anon"}try{navigator.sendBeacon("/api/gtm/link-event",new Blob([JSON.stringify({vid:v,referrer:document.referrer})],{type:"application/json"}))}catch(e){}})();</script>`
}

export function renderLinkPageHtml(config: LinkPageConfig, opts: { origin: string; beacon: boolean }): string {
  const origin = opts.origin || ''
  const accent = config.accent || DEFAULT_ACCENT
  const hrefBase = `${origin}/links/r`
  const h = config.header || { showLogo: true, headline: '', bio: '' }

  const links = (config.links || []).filter((l) => l.enabled)
  const featuredHtml = links.filter((l) => l.featured).map((l) => featuredCard(l, hrefBase)).join('')
  const gridHtml = sectionsHtml(links.filter((l) => !l.featured), accent, hrefBase)

  const socials = config.socials || {}
  const socialRow = SOCIAL_IDS.filter((id) => (socials[id] || '').trim())
    .map((id) => `<a class="ib" href="${hrefBase}/s_${id}" aria-label="${id}">${socialIcon(id)}</a>`)
    .join('')

  const footerUrl = `${hrefBase}/footer`
  const seo = config.seo || { title: '', description: '' }
  const title = escapeHtml(seo.title || h.headline || 'Links')
  const desc = escapeHtml(seo.description || h.bio || '')
  const ogImage = seo.ogImage ? escapeHtml(seo.ogImage) : ''
  const pageUrl = escapeHtml(`${origin}/links`)

  const avatar = h.avatarUrl
    ? `<img class="avatar" src="${escapeHtml(normalizeUrl(h.avatarUrl))}" alt="" loading="lazy">`
    : ''
  // The lockup sits in the top bar now, so it draws at ~60% of the configured size.
  const logoH = Math.max(18, Math.round(clampLogoSize(h.logoSize) * 0.62))
  const logoInner = h.logoUrl
    ? `<img class="logo-custom" src="${escapeHtml(normalizeUrl(h.logoUrl))}" alt="" style="height:${logoH}px;width:auto;max-width:60%;display:block"/>`
    : logoMark(accent, logoH)
  const logo = h.showLogo ? `<div class="logowrap">${logoInner}</div>` : '<span></span>'

  const meta = [
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:title" content="${title}"/>`,
    desc && `<meta property="og:description" content="${desc}"/>`,
    desc && `<meta name="description" content="${desc}"/>`,
    `<meta property="og:url" content="${pageUrl}"/>`,
    ogImage && `<meta property="og:image" content="${ogImage}"/>`,
    ogImage && `<meta property="og:image:width" content="1200"/>`,
    ogImage && `<meta property="og:image:height" content="630"/>`,
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}"/>`,
    `<meta name="twitter:title" content="${title}"/>`,
    desc && `<meta name="twitter:description" content="${desc}"/>`,
    ogImage && `<meta name="twitter:image" content="${ogImage}"/>`,
  ]
    .filter(Boolean)
    .join('\n')

  return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/>
<meta name="theme-color" content="${GROUND}"/>
<title>${title}</title>
${meta}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html{background:${GROUND}}
/* body stays transparent: a body background would paint over the fixed bg video and glow (z-index <0) */
body{background:transparent;color:#fff;font-family:${FONT};-webkit-font-smoothing:antialiased;min-height:100vh;min-height:100dvh;position:relative;overflow-x:hidden}
a{color:inherit;text-decoration:none}
.bgv{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.bgscrim{position:fixed;inset:0;z-index:-1}
.glow{position:fixed;inset:0;z-index:-1;background:radial-gradient(70% 50% at 0% 0%, rgba(0,187,165,0.30), transparent 60%),radial-gradient(80% 55% at 100% 100%, ${hexToRgba(accent, 0.28)}, transparent 62%)}
.wrap{max-width:480px;margin:0 auto;padding:calc(24px + env(safe-area-inset-top,0px)) max(22px,env(safe-area-inset-right,0px)) calc(40px + env(safe-area-inset-bottom,0px)) max(22px,env(safe-area-inset-left,0px));display:flex;flex-direction:column;gap:20px;position:relative}
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px}
.logowrap{display:flex;align-items:center}
.logo{flex:none}
.icons{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.ib{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);color:rgba(255,255,255,0.88);transition:background .15s ease,border-color .15s ease}
.ib:hover{background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.24)}
.feat{width:100%;border-radius:14px;overflow:hidden;background:rgba(255,255,255,0.05);box-shadow:0 12px 40px rgba(0,0,0,0.45)}
.feat video,.feat img{width:100%;display:block}
.avatar{width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,0.2)}
.hero{margin-top:18px;display:flex;flex-direction:column;align-items:flex-start;gap:12px}
.pill{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:500;color:#0CF4DF;padding:5px 10px;border-radius:999px;background:rgba(12,244,223,0.08);border:1px solid rgba(12,244,223,0.25)}
.pill i{width:6px;height:6px;border-radius:50%;background:#0CF4DF;box-shadow:0 0 8px #0CF4DF}
.headline{font-weight:500;font-size:clamp(22px,7.2vw,32px);line-height:1.1;letter-spacing:-0.025em;text-wrap:balance}
.headline em{font-style:normal;background:linear-gradient(135deg,#0CF4DF,#254FE5);-webkit-background-clip:text;background-clip:text;color:transparent}
.bio{font-weight:300;font-size:15px;line-height:1.55;color:rgba(255,255,255,0.68);text-wrap:pretty}
.card{display:flex;border-radius:14px;background:rgba(10,24,72,0.55);border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);transition:border-color .15s ease,background .15s ease,transform .15s ease}
.card:hover{border-color:rgba(255,255,255,0.26);background:rgba(16,34,96,0.62);transform:translateY(-1px)}
.card:focus-visible,.ib:focus-visible,.foot:focus-visible{outline:2px solid #0CF4DF;outline-offset:2px}
.chip{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:9px}
.chip-grad{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#00BBA5,#1A56DB);color:#fff}
.t-tx{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1}
.t-tx b{font-weight:500;font-size:14px;line-height:1.25;text-wrap:balance}
.t-note{font-weight:300;font-size:12px;line-height:1.45;color:rgba(255,255,255,0.62);text-wrap:balance}
.go{flex:none;color:rgba(255,255,255,0.45);display:inline-flex}
.demo{align-items:center;gap:14px;padding:18px 16px;background:linear-gradient(135deg,rgba(0,187,165,0.28),rgba(26,86,219,0.32));border-color:rgba(12,244,223,0.35)}
.demo .t-tx b{font-size:15px}
.demo .go{color:rgba(255,255,255,0.75)}
.lab{display:flex;align-items:center;gap:10px;font-size:10px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:#00BBA5;margin:10px 2px -6px}
.lab::after{content:"";flex:1;height:1px;background:rgba(255,255,255,0.12)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.tile{position:relative;flex-direction:column;gap:14px;padding:16px 15px 17px}
.tile .go{position:absolute;right:13px;top:16px}
.tile.wide{grid-column:1/-1;flex-direction:row;align-items:center}
.tile.wide .go{position:static}
.dots{display:flex;justify-content:center;gap:5px;margin-top:16px}
.dots i{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,0.25)}
.dots i:first-child{width:14px;border-radius:3px;background:#0CF4DF}
.foot{align-self:center;font-size:11.5px;letter-spacing:0.04em;color:rgba(255,255,255,0.5)}
.foot:hover{color:rgba(255,255,255,0.85)}
.rise{animation:rise .55s cubic-bezier(.2,.7,.2,1) backwards}
@keyframes rise{from{opacity:0;transform:translateY(10px)}}
@media (prefers-reduced-motion: reduce){.bgv{display:none}.rise{animation:none}.card:hover{transform:none}}
@media (max-width:375px){.wrap{padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}.grid{gap:10px}.tile{padding:14px 12px 15px}.t-note{font-size:11.5px}}
@media (max-width:329px){.grid{grid-template-columns:1fr}.tile.wide{flex-direction:column;align-items:flex-start}.tile.wide .go{position:absolute}}
</style></head><body>
${config.background?.enabled && config.background.url ? backgroundLayer(config, accent) : `<div class="glow"></div>`}
<main class="wrap">
<div class="bar">${logo}${socialRow ? `<nav class="icons" aria-label="Social accounts">${socialRow}</nav>` : ''}</div>
${featuredEmbed(config)}
${avatar}
<div class="hero rise">${h.tagline ? `<span class="pill"><i></i>${escapeHtml(h.tagline)}</span>` : ''}${h.headline ? `<h1 class="headline">${headlineHtml(h.headline, h.highlight)}</h1>` : ''}${h.bio ? `<p class="bio">${escapeHtml(h.bio)}</p>` : ''}</div>
${featuredHtml ? `<div class="rise" style="animation-delay:.12s;display:flex;flex-direction:column;gap:8px">${featuredHtml}</div>` : ''}
${gridHtml ? `<div class="rise" style="animation-delay:.22s;display:flex;flex-direction:column;gap:20px">${gridHtml}</div>` : ''}
<div class="dots" aria-hidden="true"><i></i><i></i><i></i></div>
<a class="foot" href="${footerUrl}">${escapeHtml(stripScheme(config.footerUrl || origin))}</a>
</main>
${opts.beacon ? beaconScript() : ''}
</body></html>`
}

function stripScheme(u: string): string {
  return String(u || '').replace(/^https?:\/\//i, '').replace(/\/+$/, '') || 'Home'
}

/** Minimal branded placeholder for /links before any config is saved. */
export function renderComingSoonHtml(): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>Coming soon</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}html,body{height:100%}
body{background:${GROUND};color:#fff;font-family:${FONT};display:flex;align-items:center;justify-content:center;text-align:center;padding:24px}
.glow{position:fixed;inset:0;z-index:-1;background:radial-gradient(circle at 100% 100%, ${hexToRgba(DEFAULT_ACCENT, 0.4)} 0%, ${hexToRgba(DEFAULT_ACCENT, 0.15)} 30%, transparent 60%)}
h1{font-weight:800;font-size:26px;letter-spacing:-.01em}p{margin-top:10px;color:rgba(255,255,255,0.7);font-size:15px}</style></head>
<body><div class="glow"></div><div><h1>Coming soon</h1><p>This page is being set up.</p></div></body></html>`
}
