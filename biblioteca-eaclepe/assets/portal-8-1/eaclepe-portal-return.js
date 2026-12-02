/* EACLepe Portal Premium 8.1 — Barra discreta y accesible de retorno al Portal
   Uso no destructivo en cualquiera de las 7 aplicaciones interactivas:
   <script defer src="https://carele81-rgb.github.io/eaclepe-aplicaciones/biblioteca-eaclepe/assets/portal-8-1/eaclepe-portal-return.js"></script>
*/
(function () {
  'use strict';
  if (document.getElementById('eacl-return-bar')) { return; }

  var PORTAL = 'https://edwinalbertocastillo.blogspot.com/';
  var BIB = 'https://carele81-rgb.github.io/eaclepe-aplicaciones/biblioteca-eaclepe/';
  var path = (window.location.pathname || '').toLowerCase();

  var AREA_MAP = [
    { match: 'observatorio-macroeconomico', label: 'Inteligencia económica', href: BIB + 'secciones/inteligencia-economica.html' },
    { match: 'microeconomia', label: 'Campus universitario', href: BIB + 'secciones/campus-universitario.html' },
    { match: 'pobreza-guatemala', label: 'Economía y desarrollo', href: BIB + 'areas/economia-y-desarrollo.html' },
    { match: 'nav10', label: 'Investigación territorial', href: BIB + 'secciones/investigacion-territorial.html' },
    { match: 'potencialidades-territoriales', label: 'Investigación territorial', href: BIB + 'secciones/investigacion-territorial.html' },
    { match: 'cruz-cosmica-maya', label: 'Patrimonio cultural maya', href: BIB + 'areas/patrimonio-cultural-maya.html' },
    { match: 'reloj-maya', label: 'Patrimonio cultural maya', href: BIB + 'areas/patrimonio-cultural-maya.html' }
  ];

  var area = { label: 'Biblioteca Digital', href: BIB };
  for (var i = 0; i < AREA_MAP.length; i++) {
    if (path.indexOf(AREA_MAP[i].match) !== -1) { area = AREA_MAP[i]; break; }
  }

  var style = document.createElement('style');
  style.textContent =
    '#eacl-return-bar{font-family:system-ui,-apple-system,Segoe UI,Arial,sans-serif;background:#09131D;color:#F3EFE6;' +
    'border-bottom:2px solid #D4AF67;padding:8px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:13px;line-height:1.3;z-index:9999;position:relative;}' +
    '#eacl-return-bar a{color:#F3EFE6;text-decoration:none;font-weight:600;padding:4px 8px;border-radius:6px;}' +
    '#eacl-return-bar a:hover{color:#D4AF67;text-decoration:underline;}' +
    '#eacl-return-bar a:focus-visible{outline:2px solid #D4AF67;outline-offset:2px;}' +
    '#eacl-return-bar .eacl-ret-home{color:#D4AF67;font-weight:700;}' +
    '#eacl-return-bar .eacl-ret-links{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}';
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.id = 'eacl-return-bar';
  nav.setAttribute('aria-label', 'Retorno al Portal EACLepe');
  nav.innerHTML =
    '<a class="eacl-ret-home" href="' + PORTAL + '">&#8592; Volver al Portal EACLepe</a>' +
    '<div class="eacl-ret-links">' +
      '<a href="' + area.href + '">' + area.label + '</a>' +
      '<a href="' + BIB + '">Biblioteca Digital</a>' +
    '</div>';

  if (document.body.firstChild) {
    document.body.insertBefore(nav, document.body.firstChild);
  } else {
    document.body.appendChild(nav);
  }
})();