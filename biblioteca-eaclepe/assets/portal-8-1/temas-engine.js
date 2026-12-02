(function () {
  'use strict';

  /* Menu movil accesible */
  var toggle = document.getElementById('nav-toggle');
  var panel = document.getElementById('nav-panel');
  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && panel.classList.contains('is-open')) {
        panel.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* Buscador institucional del encabezado -> envia a Biblioteca con ?q= (sin sensibilidad a tildes) */
  var hdrForm = document.getElementById('hdr-search-form');
  if (hdrForm) {
    hdrForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var qInput = hdrForm.querySelector('input[name="q"]');
      var term = qInput ? qInput.value.trim() : '';
      var target = '../index.html' + (term ? ('?q=' + encodeURIComponent(term)) : '');
      window.location.href = target;
    });
  }

  var cfgEl = document.getElementById('eacl-page-config');
  if (!cfgEl) { return; }
  var cfg = JSON.parse(cfgEl.textContent || '{}');

  var grid = document.getElementById('topic-cards');
  var countEl = document.getElementById('topic-count');
  var qEl = document.getElementById('topic-q');
  var yearEl = document.getElementById('topic-year');
  var areaEl = document.getElementById('topic-area');
  var tipoEl = document.getElementById('topic-tipo');
  var resetEl = document.getElementById('topic-reset');
  var featuredEl = document.getElementById('revista-featured-box');

  if (!grid) { return; }

  var AREA_COLORS = {
    'Economía y desarrollo': '#0E4D64',
    'Política, derecho y sociedad': '#6E232E',
    'Filosofía, ciencia y pensamiento': '#1D4D3E',
    'Educación e investigación': '#1A365D',
    'Cultura y cosmovisión maya': '#164E43',
    'Recursos y proyectos': '#7A5B1F'
  };

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function safeUrl(u) {
    var s = String(u || '').trim();
    if (/^https?:\/\//i.test(s) || s.charAt(0) === '/') { return s; }
    return 'https://edwinalbertocastillo.blogspot.com/';
  }

  function sortItems(arr) {
    return arr.slice().sort(function (a, b) {
      return String(b.fecha || b.anio || '').localeCompare(String(a.fecha || a.anio || ''));
    });
  }

  var baseItems = [];

  function populateSelect(sel, vals, defaultLabel) {
    if (!sel) { return; }
    sel.innerHTML = '<option value="">' + esc(defaultLabel) + '</option>';
    vals.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v; o.textContent = v;
      sel.appendChild(o);
    });
  }

  function renderFeatured(item) {
    if (!featuredEl || !item) { return; }
    var col = AREA_COLORS[item.area] || '#0E4D64';
    var meta = [item.fecha || item.anio || '', item.tipo || ''].filter(Boolean).join(' · ');
    var authorHtml = item.autor ? ('<div class="res-author">Autor: ' + esc(item.autor) + '</div>') : '';
    var descHtml = '<p>' + esc(item.descripcion || 'Documento indexado en el catálogo dinámico vigente de EACLepe.') + '</p>';
    featuredEl.innerHTML =
      '<div class="featured-media">' +
        '<img src="' + esc((item.imagen_aprobada === true && /^https:\/\/[a-z0-9.-]+\/[^\s"'<>]+$/i.test(String(item.imagen || '')) && String(item.imagen).indexOf('..') === -1) ? item.imagen : '../assets/eaclepe-visual/biblioteca/biblioteca-editorial-ia-provisional.jpg') + '" alt="' + esc(item.imagen_alt || 'Ilustración editorial provisional generada por IA del acervo académico EACLepe') + '" width="960" height="716"/>' +
        '<div class="featured-cap">' + esc((item.imagen_aprobada === true && /^https:\/\/[a-z0-9.-]+\/[^\s"'<>]+$/i.test(String(item.imagen || '')) && String(item.imagen).indexOf('..') === -1) ? ([item.imagen_tipo || 'Recurso del artículo', item.imagen_autor || '', item.imagen_licencia || ''].filter(Boolean).join(' · ')) : 'Ilustración editorial provisional generada por IA (Categoría C) · Imagen predeterminada del acervo.') + '</div>' +
      '</div>' +
      '<div class="featured-content">' +
        '<span class="res-badge" style="--card-accent:' + col + ';">' + esc(item.area || 'Publicación') + '</span>' +
        '<h3>' + esc(item.titulo) + '</h3>' +
        '<div class="res-meta">' + esc(meta) + '</div>' +
        authorHtml +
        descHtml +
        '<div class="res-actions">' +
          '<a class="btn-gold" href="' + esc(safeUrl(item.url)) + '" rel="noopener noreferrer">Leer publicación original &#8594;</a>' +
          '<a class="res-link" href="../index.html">Ver catálogo completo &#8594;</a>' +
        '</div>' +
      '</div>';
  }

  function renderList() {
    var q = qEl ? norm(qEl.value.trim()) : '';
    var y = yearEl ? yearEl.value : '';
    var a = areaEl ? areaEl.value : '';
    var t = tipoEl ? tipoEl.value : '';

    var list = baseItems.filter(function (x) {
      if (y && String(x.anio || '') !== y) { return false; }
      if (a && String(x.area || '') !== a) { return false; }
      if (t && String(x.tipo || '') !== t) { return false; }
      if (q) {
        var hay = norm([x.titulo, x.area, x.tipo, x.autor, x.descripcion, (x.etiquetas || []).join(' ')].join(' '));
        if (hay.indexOf(q) === -1) { return false; }
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = list.length + ' de ' + baseItems.length + (baseItems.length === 1 ? ' publicación' : ' publicaciones');
    }

    if (!list.length) {
      var qParam = qEl && qEl.value.trim() ? ('?q=' + encodeURIComponent(qEl.value.trim())) : '';
      grid.innerHTML =
        '<div class="empty-state" style="grid-column:1/-1;">' +
          '<p><strong>No hay publicaciones que coincidan con estos filtros en esta sección.</strong></p>' +
          '<p><a class="res-link" href="../index.html' + esc(qParam) + '">Buscar en toda la Biblioteca Digital &#8594;</a> &nbsp;|&nbsp; <a class="res-link" href="https://edwinalbertocastillo.blogspot.com/search' + esc(qParam) + '">Consultar archivo en Blogger &#8594;</a></p>' +
        '</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var c = AREA_COLORS[it.area] || '#0E4D64';
      var meta = [it.fecha || it.anio || '', it.tipo || ''].filter(Boolean).join(' · ');
      var TIPO_TXT = {
        fotografia_documental: 'Fotografía documental',
        ilustracion_editorial: 'Ilustración editorial',
        infografia_cientifica: 'Infografía científica',
        imagen_ia: 'Imagen generada por IA',
        recurso_historico: 'Recurso histórico',
        imagen_institucional: 'Imagen institucional'
      };
      var thumbHtml = '';
      var safeImgUrl = String(it.imagen || '').trim(); var validSafeImg = (/^https:\/\/[a-z0-9.-]+\/[^\s"'<>]+$/i.test(safeImgUrl) && safeImgUrl.indexOf('..') === -1 && safeImgUrl.indexOf('@') === -1) || (/^\.\.\/assets\/eaclepe-visual\/[a-z0-9\/._-]+$/i.test(safeImgUrl)); if (it.imagen_aprobada === true && validSafeImg) {
        var natLbl = TIPO_TXT[it.imagen_tipo] || 'Recurso visual';
        var capTxt = [natLbl, it.imagen_autor ? ('Autor: ' + it.imagen_autor) : '', it.imagen_licencia || ''].filter(Boolean).join(' · ');
        thumbHtml = '<div class="card-thumb-wrap"><img loading="lazy" decoding="async" width="640" height="360" src="' + esc(it.imagen) + '" alt="' + esc(it.imagen_alt || it.titulo) + '"/><div class="card-thumb-cap">' + esc(capTxt) + '</div></div>';
      }
      html += '<article class="res-card" style="--card-accent:' + c + ';">' +
        thumbHtml +
        '<span class="res-badge">' + esc(it.area || 'Publicación') + '</span>' +
        '<h3>' + esc(it.titulo) + '</h3>' +
        '<div class="res-meta">' + esc(meta) + '</div>' +
        (it.autor ? '<div class="res-author">' + esc(it.autor) + '</div>' : '') +
        (it.descripcion ? '<p>' + esc(it.descripcion) + '</p>' : '') +
        '<div class="res-actions"><a class="res-link" href="' + esc(safeUrl(it.url)) + '" rel="noopener noreferrer">Consultar documento original &#8594;</a></div>' +
        '</article>';
    }
    grid.innerHTML = html;
  }

  function showUnavailable() {
    if (countEl) { countEl.textContent = 'Catálogo dinámico no disponible temporalmente'; }
    grid.innerHTML =
      '<div class="empty-state" style="grid-column:1/-1;">' +
        '<p><strong>No se pudo consultar el catálogo dinámico vigente (<code>catalogo.json</code>).</strong></p>' +
        '<p>Por integridad documental no se muestran registros retirados ni datos ficticios. Puede consultar directamente el archivo vivo en Blogger.</p>' +
        '<p><a class="btn-gold" href="https://edwinalbertocastillo.blogspot.com/search">Abrir archivo vivo en Blogger &#8594;</a></p>' +
      '</div>';
  }

  var catalogUrl = window.EACL_CATALOG_URL || '../catalogo.json';
  fetch(catalogUrl, { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) { throw new Error('HTTP ' + r.status); } return r.json(); })
    .then(function (parsed) {
      if (!Array.isArray(parsed)) { throw new Error('Formato inesperado'); }
      var all = sortItems(parsed);

      if (cfg.areas && cfg.areas.length) {
        var allowed = cfg.areas.map(norm);
        baseItems = all.filter(function (x) { return allowed.indexOf(norm(x.area)) !== -1; });
      } else if (cfg.keywords && cfg.keywords.length) {
        var kws = cfg.keywords.map(norm);
        baseItems = all.filter(function (x) {
          var hay = norm([x.titulo, x.area, x.descripcion, (x.etiquetas || []).join(' ')].join(' '));
          return kws.some(function (k) { return hay.indexOf(k) !== -1; });
        });
      } else {
        baseItems = all;
      }

      if (featuredEl && baseItems.length) {
        renderFeatured(baseItems[0]);
      }

      var years = Array.from(new Set(baseItems.map(function (x) { return String(x.anio || ''); }).filter(Boolean))).sort().reverse();
      var areas = Array.from(new Set(baseItems.map(function (x) { return String(x.area || ''); }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'es'); });
      var tipos = Array.from(new Set(baseItems.map(function (x) { return String(x.tipo || ''); }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'es'); });

      populateSelect(yearEl, years, 'Todos los años');
      populateSelect(areaEl, areas, 'Todas las áreas');
      populateSelect(tipoEl, tipos, 'Todos los tipos');

      var params = new URLSearchParams(window.location.search);
      if (qEl && params.get('q')) { qEl.value = params.get('q'); }
      if (yearEl && params.get('anio')) { yearEl.value = params.get('anio'); }
      if (areaEl && params.get('area')) { areaEl.value = params.get('area'); }

      [qEl, yearEl, areaEl, tipoEl].forEach(function (el) {
        if (el) { el.addEventListener('input', renderList); el.addEventListener('change', renderList); }
      });
      if (resetEl) {
        resetEl.addEventListener('click', function () {
          if (qEl) { qEl.value = ''; }
          if (yearEl) { yearEl.value = ''; }
          if (areaEl) { areaEl.value = ''; }
          if (tipoEl) { tipoEl.value = ''; }
          renderList();
        });
      }
      renderList();
    })
    .catch(showUnavailable);
})();