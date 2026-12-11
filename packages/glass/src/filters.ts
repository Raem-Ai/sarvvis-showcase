/** The two approved filters, ids prefixed g-. Inject once per page. */
export const FILTERS_SVG =
  '<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">' +
  // lens filter, verbatim except id="g-lens"
  '<filter id="g-lens" x="0" y="0" width="100%" height="100%">' +
  '<feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="n"/>' +
  '<feGaussianBlur in="n" stdDeviation="2" result="nb"/>' +
  '<feDisplacementMap in="SourceGraphic" in2="nb" scale="38" xChannelSelector="R" yChannelSelector="G"/>' +
  '</filter>' +
  // drop filter, verbatim except id="g-drop" (the feImage href is copied exactly)
  '<filter id="g-drop" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">' +
  '<feImage href="data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271024%27%20height%3D%271024%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27r%27%20x1%3D%270%27%20x2%3D%271%27%20y1%3D%270%27%20y2%3D%270%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23000%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23f00%27/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20x2%3D%270%27%20y1%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23000%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%230f0%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%271024%27%20height%3D%271024%27%20fill%3D%27url%28%23r%29%27/%3E%3Crect%20width%3D%271024%27%20height%3D%271024%27%20fill%3D%27url%28%23g%29%27%20style%3D%27mix-blend-mode%3Ascreen%27/%3E%3C/svg%3E" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map"/>' +
  '<feGaussianBlur in="map" stdDeviation="0.01" result="smap"/>' +
  '<feDisplacementMap in="SourceGraphic" in2="smap" scale="-0.4" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
  '<feGaussianBlur in="d" stdDeviation="0.0035"/>' +
  '</filter>' +
  "</svg>";
