/* Simlá · catálogo de vestidos de fiesta. Sitio estático: la selección se coordina por WhatsApp. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- Datos ---------- */

  // true muestra la etiqueta "Foto provisoria" sobre cada imagen. Las 8 fotos actuales son de estudio (generadas a partir de las fichas de Canva).
  const FOTOS_PROVISORIAS = false;
  const TIENDA = 'Simlá';
  const WHATSAPP = '56982772980'; // número de WhatsApp Business, sin + ni espacios

  // Carta de colores leída de los cuadraditos de las fichas de Canva (los nombres son una propuesta).
  const TONOS = {
    blanco:      { nombre: 'Blanco',              hex: '#FFFDFD' },
    vizon:       { nombre: 'Vizón',               hex: '#B69F92' },
    negro:       { nombre: 'Negro',               hex: '#000000' },
    botella:     { nombre: 'Verde botella',       hex: '#003D20' },
    manzana:     { nombre: 'Verde manzana',       hex: '#70AD56' },
    petroleo:    { nombre: 'Azul petróleo',       hex: '#004E7A' },
    chocolate:   { nombre: 'Chocolate',           hex: '#493424' },
    rosa:        { nombre: 'Rosa palo',           hex: '#FFC2C2' },
    fucsia:      { nombre: 'Fucsia',              hex: '#CC007E' },
    marino:      { nombre: 'Azul marino',         hex: '#020C45' },
    rey:         { nombre: 'Azul rey',            hex: '#00167A' },
    lavanda:     { nombre: 'Lavanda',             hex: '#99ACFF' },
    mantequilla: { nombre: 'Amarillo mantequilla', hex: '#FAE078' },
    rojo:        { nombre: 'Rojo',                hex: '#CC0000' },
    vino:        { nombre: 'Vino',                hex: '#661414' },
    // Tonos que solo tiene la capa de gasa (leídos de la foto del perchero; los nombres son una propuesta).
    turquesa:    { nombre: 'Turquesa',            hex: '#14998A' },
    amarillo:    { nombre: 'Amarillo',            hex: '#E8C21A' },
    // Tonos que solo tiene Ziva (leídos de su ficha de Canva; los nombres son una propuesta).
    morado:      { nombre: 'Morado',              hex: '#8B1FAF' },
    lila:        { nombre: 'Lila',                hex: '#E0A8E6' },
    verde:       { nombre: 'Verde',               hex: '#2F7A1F' },
  };
  // Carta de Ziva en el orden de su ficha.
  const CARTA_ZIVA = ['morado', 'lila', 'vino', 'rojo', 'botella', 'verde', 'rey', 'rosa'];
  // Carta de la capa en el orden del perchero.
  const CARTA_CAPA = ['vino', 'rosa', 'turquesa', 'amarillo', 'negro', 'chocolate', 'botella', 'blanco', 'vizon', 'rey', 'marino'];
  const CARTA_14 = ['blanco', 'vizon', 'negro', 'botella', 'manzana', 'petroleo', 'chocolate', 'rosa', 'fucsia', 'marino', 'rey', 'lavanda', 'mantequilla', 'rojo'];
  const CARTA_ALBA = ['vizon', 'negro', 'botella', 'chocolate', 'rosa', 'fucsia', 'marino', 'rey', 'vino'];

  const VESTIDOS = [
    {
      id: 'laila', nombre: 'Laila', num: 'I', precio: 59990, campo: '#0B1440',
      corte: 'Strapless drapeado',
      rasgos: ['Escote recto sin tirantes', 'Cuerpo drapeado', 'Hombros descubiertos'],
      descripcion: 'Nuestro vestido Laila es un vestido largo strapless, de escote recto y cuerpo drapeado, hecho en lycra fría. Deja los hombros descubiertos; incluye un pañuelo a tono.',
      fotos: [{ src: 'fotos/Dalia_frente_real.jpeg', eti: 'Frente' }, { src: 'fotos/Dalia_tres_cuartos_real.jpeg', eti: 'Tres cuartos' }],
      carta: CARTA_14, foto: { tono: 'Azul marino', cercano: 'marino' },
    },
    {
      id: 'gala', nombre: 'Gala', num: 'II', precio: 59990, campo: '#5A101D',
      corte: 'Halter con abertura',
      rasgos: ['Cuello halter alto', 'Abertura en la falda', 'Espalda descubierta'],
      descripcion: 'Nuestro vestido Gala es un vestido largo de cuello halter alto, con abertura en la falda y la espalda descubierta, hecho en lycra fría.',
      fotos: [{ src: 'fotos/Atenea_frente_real_zoom.jpeg', eti: 'Frente' }, { src: 'fotos/Atenea_espalda_real_zoom.jpeg', eti: 'Espalda' }],
      carta: CARTA_14, foto: { tono: 'Vino', cercano: 'rojo' },
    },
    {
      id: 'cleo', nombre: 'Cleo', num: 'III', precio: 59990, campo: '#3A261B',
      corte: 'Asimétrico con paño',
      rasgos: ['Escote asimétrico', 'Paño que envuelve el cuello', 'Caída larga por la espalda'],
      descripcion: 'Nuestro vestido Cleo es un vestido largo de escote asimétrico, con un paño que envuelve el cuello y cae por la espalda, hecho en lycra fría.',
      fotos: [{ src: 'fotos/Lazo_frente_real.jpeg', eti: 'Frente' }, { src: 'fotos/Lazo_espalda_real.jpeg', eti: 'Espalda' }],
      carta: CARTA_14, foto: { tono: 'Chocolate', cercano: 'chocolate' },
    },
    {
      id: 'alba', nombre: 'Alba', num: 'IV', precio: 59990, campo: '#0C3A33',
      corte: 'Escote en V con nudo',
      rasgos: ['Tirantes finos', 'Escote en V', 'Nudo central bajo el busto'],
      descripcion: 'Nuestro vestido Alba es un vestido largo de tirantes finos y escote en V, con un nudo central bajo el busto, hecho en lycra fría.',
      fotos: [{ src: 'fotos/Lily_frente_real.jpeg', eti: 'Frente' }, { src: 'fotos/Lily_espalda_real.jpeg', eti: 'Espalda' }],
      carta: CARTA_ALBA, foto: { tono: 'Verde botella', cercano: 'botella' },
    },
    {
      id: 'ziva', nombre: 'Ziva', num: 'V', precio: 59990, campo: '#0A1E6E',
      corte: 'Halter con escote en V',
      rasgos: ['Cuello halter', 'Escote en V profundo', 'Espalda descubierta con lazo'],
      descripcion: 'Nuestro vestido Ziva es un vestido largo de cuello halter y escote en V profundo, con pretina marcada en la cintura y la espalda descubierta, cerrada con un lazo al cuello, hecho en lycra fría.',
      materiales: ['Lycra fría'],
      fotos: [{ src: 'fotos/Ziva_frente_sin_pies.jpeg', eti: 'Frente' }, { src: 'fotos/Ziva_espalda_sin_pies.jpeg', eti: 'Espalda' }],
      carta: CARTA_ZIVA, foto: { tono: 'Azul rey', cercano: 'rey' },
    },
  ];

  // Complementos: no van en la grilla de vestidos, tienen su propio bloque en la portada.
  const COMPLEMENTOS = [
    {
      id: 'capa', nombre: 'Capa de gasa', precio: 24990, complemento: true,
      sobre: 'Complemento · gasa',
      materiales: ['Gasa'],
      descripcion: 'Una capa de gasa liviana y sofisticada. Se lleva sobre los hombros o anudada al cuello, y combina con todos los vestidos de la colección.',
      // Fotos oficiales en formato 4:5, cada una en un tono de la carta. Carta: los 11 tonos del perchero.
      fotos: [
        { src: 'fotos/Capa_azul_marino.jpeg', eti: 'Azul marino · con vestido', formato: '4 / 5' },
        { src: 'fotos/Capa_vino.jpeg', eti: 'Vino · sobre los hombros', formato: '4 / 5' },
        { src: 'fotos/Capa_turquesa.jpeg', eti: 'Turquesa · anudada al cuello', formato: '4 / 5' },
      ],
      // Tonos que aparecen en alguna foto: al elegirlos, la ficha dice que hay foto de ese tono.
      tonosConFoto: ['vino', 'turquesa', 'marino'],
      carta: CARTA_CAPA, foto: { tono: 'Azul marino', cercano: 'marino' },
    },
  ];
  const PRODUCTOS = [...VESTIDOS, ...COMPLEMENTOS];
  // "Vestido Laila" o "Capa de gasa": así se nombra en textos y en el mensaje.
  const etiqueta = v => v.complemento ? v.nombre : `Vestido ${v.nombre}`;
  const tagFoto = f => (FOTOS_PROVISORIAS || f.provisoria) ? '<span class="provisoria">Foto provisoria</span>' : '';

  const MODOS = {
    prueba: { corto: 'Prueba', titulo: 'Probármelo', detalle: 'En el showroom, con cita previa', frase: 'Quiero probármelo en el showroom (con cita previa)' },
    envio:  { corto: 'Despacho', titulo: 'Recibirlo', detalle: 'Con despacho a domicilio', frase: 'Quiero recibirlo con despacho a domicilio' },
  };

  /* ---------- Utilidades ---------- */

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pesos = n => '$' + n.toLocaleString('es-CL');
  const vestido = id => PRODUCTOS.find(v => v.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tagProv = FOTOS_PROVISORIAS ? '<span class="provisoria">Foto provisoria</span>' : '';

  const guardado = {
    leer() { try { return JSON.parse(localStorage.getItem('simla.seleccion')) || []; } catch { return []; } },
    escribir(v) { try { localStorage.setItem('simla.seleccion', JSON.stringify(v)); } catch { /* sin almacenamiento: sigue en memoria */ } },
  };
  let seleccion = guardado.leer().filter(i => vestido(i.id) && TONOS[i.tono] && MODOS[i.modo]);

  /* ---------- Catálogo ---------- */

  function cuadraditos(v, clase = 'cuadradito') {
    return v.carta.map(k => {
      const t = TONOS[k];
      return `<button type="button" class="${clase}${k === v.foto.cercano ? ' es-foto' : ''}" style="--c:${t.hex}" data-ver="${v.id}" data-tono="${k}" title="${esc(t.nombre)}" aria-label="${esc(v.nombre)} en ${esc(t.nombre)}"></button>`;
    }).join('');
  }

  function pintarCatalogo() {
    $('[data-catalogo]').innerHTML = VESTIDOS.map(v => `
      <article class="ficha">
        <div class="ficha__foto">
          <img class="a" src="${v.fotos[0].src}" alt="Vestido ${esc(v.nombre)}, ${esc(v.fotos[0].eti.toLowerCase())}" width="800" height="1200" loading="eager">
          <img class="b" src="${v.fotos[1].src}" alt="" width="800" height="1200" loading="lazy">
          ${tagProv}
          <span class="ficha__mirar" aria-hidden="true">Vista rápida</span>
        </div>
        <div class="ficha__datos">
          <div class="ficha__linea">
            <h3 class="ficha__nombre"><button type="button" data-ver="${v.id}">${esc(v.nombre)}</button></h3>
            <p class="ficha__precio">${pesos(v.precio)}</p>
          </div>
          <p class="ficha__corte">${esc(v.corte)} · Talla única</p>
          <div class="ficha__tonos">
            <p>${v.carta.length} ${v.carta.length === 1 ? "color disponible" : "colores disponibles"}</p>
            <div class="cuadraditos">${cuadraditos(v)}</div>
          </div>
        </div>
      </article>`).join('');
    // Tonos de la capa en su bloque de la portada
    $$('[data-tonos-de]').forEach(el => { el.innerHTML = cuadraditos(vestido(el.dataset.tonosDe)); });
    $$('[data-cuenta-de]').forEach(el => { const n = vestido(el.dataset.cuentaDe).carta.length; el.textContent = `${n} ${n === 1 ? 'color disponible' : 'colores disponibles'}`; });
  }

  /* ---------- Capas ---------- */

  const velo = $('[data-velo]');
  const paneles = { vista: $('[data-panel="vista"]'), seleccion: $('[data-panel="seleccion"]'), mensaje: $('[data-panel="mensaje"]') };
  let pila = [];        // paneles abiertos, el último arriba
  let volverA = null;   // foco al cerrar

  function abrir(nombre) {
    if (!pila.length) volverA = document.activeElement;
    pila = pila.filter(n => n !== nombre);
    // la vista rápida y la selección no conviven: una reemplaza a la otra
    if (nombre !== 'mensaje') pila.filter(n => n !== 'mensaje').forEach(n => ocultar(n));
    pila = pila.filter(n => nombre === 'mensaje' ? true : n === 'mensaje');
    pila.push(nombre);
    const p = paneles[nombre];
    p.hidden = false; velo.hidden = false;
    velo.style.zIndex = nombre === 'mensaje' ? 55 : 40;
    document.documentElement.classList.add('bloqueado');
    requestAnimationFrame(() => requestAnimationFrame(() => { p.classList.add('visible'); velo.classList.add('visible'); }));
    p.focus({ preventScroll: true });
  }

  function ocultar(nombre) {
    const p = paneles[nombre];
    p.classList.remove('visible');
    setTimeout(() => { if (!p.classList.contains('visible')) p.hidden = true; }, 560);
  }

  function cerrar(nombre = pila[pila.length - 1]) {
    if (!nombre) return;
    ocultar(nombre);
    pila = pila.filter(n => n !== nombre);
    if (pila.length) { velo.style.zIndex = 40; return; }
    velo.classList.remove('visible');
    setTimeout(() => { if (!pila.length) velo.hidden = true; }, 420);
    document.documentElement.classList.remove('bloqueado');
    if (volverA && volverA.focus) volverA.focus({ preventScroll: true });
  }

  /* ---------- Vista rápida ---------- */

  let vista = { id: null, tono: null, modo: 'prueba', agregado: false };

  function abrirVista(id, tono) {
    const v = vestido(id);
    vista = { id, tono: tono && v.carta.includes(tono) ? tono : (v.foto.cercano || v.carta[0]), modo: vista.modo || 'prueba', agregado: false };
    pintarVista(true);
    abrir('vista');
  }

  function notaTono(v) {
    const t = TONOS[vista.tono];
    if (!v.foto.cercano) return `Elegiste <strong>${esc(t.nombre)}</strong>. La foto muestra ${esc(v.foto.tono)}. La disponibilidad se confirma por WhatsApp.`;
    if (v.tonosConFoto) {
      return v.tonosConFoto.includes(vista.tono)
        ? `<strong>${esc(t.nombre)}</strong> aparece en las fotos. La disponibilidad se confirma por WhatsApp.`
        : `Elegiste <strong>${esc(t.nombre)}</strong>. Las fotos muestran la capa en azul marino, vino y turquesa.`;
    }
    if (vista.tono === v.foto.cercano) {
      return `<strong>${esc(t.nombre)}</strong> es el tono de la foto. La disponibilidad se confirma por WhatsApp.`;
    }
    return `Elegiste <strong>${esc(t.nombre)}</strong>. La foto muestra el vestido en ${esc(v.foto.tono.toLowerCase())}.`;
  }

  function pintarVista(completa) {
    const v = vestido(vista.id), grupo = v.complemento ? COMPLEMENTOS : VESTIDOS, i = grupo.indexOf(v), t = TONOS[vista.tono];
    const ant = grupo[(i + grupo.length - 1) % grupo.length], sig = grupo[(i + 1) % grupo.length];
    const navegar = grupo.length > 1 ? `
        <div class="hoja__nav">
          <button type="button" data-ver="${ant.id}" aria-label="Anterior: ${esc(ant.nombre)}">← ${esc(ant.nombre)}</button>
          <button type="button" data-ver="${sig.id}" aria-label="Siguiente: ${esc(sig.nombre)}">${esc(sig.nombre)} →</button>
        </div>` : '';
    const chips = ['Talla única', ...(v.materiales || ['Lycra fría'])];
    const p = paneles.vista;
    const scroll = completa ? 0 : ($('.vista__info', p)?.scrollTop || 0), scrollC = completa ? 0 : ($('.hoja__cuerpo', p)?.scrollTop || 0);

    const accion = vista.agregado ? `
      <div class="confirmacion" tabindex="-1" data-confirmacion>
        <p class="confirmacion__titulo">Quedó en tu selección</p>
        <p class="confirmacion__item"><i style="--c:${t.hex}"></i>${esc(v.nombre)} · ${esc(t.nombre)} · ${esc(MODOS[vista.modo].corto)}</p>
        <p>Contáctanos por WhatsApp para coordinar tu prueba de vestido o un envío y revisar los métodos de pago.</p>
        <div class="confirmacion__botones">
          <button type="button" class="btn btn--lleno btn--ancho btn--whatsapp" data-coordinar>Reserva y coordina por WhatsApp</button>
          <button type="button" class="btn btn--linea btn--ancho" data-cerrar>Seguir mirando</button>
        </div>
      </div>` : `
      <div class="vista__accion">
        <button type="button" class="btn btn--lleno btn--ancho" data-agregar>Agregar a mi selección</button>
        <p class="vista__micro">Guardar no es comprar. Tu selección es la lista que nos envías por WhatsApp para coordinar la prueba o el envío.</p>
      </div>`;

    p.innerHTML = `
      <div class="hoja__barra">
        <span>${grupo.length > 1 ? `${i + 1} / ${grupo.length}` : 'Complemento'}<span class="largo"> · Vista rápida</span></span>${navegar}
        <button type="button" data-cerrar>Cerrar</button>
      </div>
      <div class="hoja__cuerpo">
        <div class="galeria" tabindex="0" aria-label="Fotos de ${esc(v.nombre)}">
          ${v.fotos.map((f, n) => `
            <button type="button" class="galeria__toma${f.ancha ? ' galeria__toma--ancha' : ''}" data-lupa-src="${f.src}" aria-label="Ampliar foto: ${esc(f.eti)}">
              <img src="${f.src}" alt="${esc(etiqueta(v))}, ${esc(f.eti.toLowerCase())}" width="800" height="${f.ancha ? 580 : 1200}"${f.formato ? ` style="aspect-ratio:${f.formato}"` : ''}>
              <span>0${n + 1} · ${esc(f.eti)}</span>${tagFoto(f)}
            </button>`).join('')}
        </div>
        <div class="vista__info">
          <div class="vista__cab">
            <p class="vista__sobre">${esc(v.sobre || 'Vestido de fiesta · largo')}</p>
            <h2 class="vista__nombre">${esc(v.nombre)}</h2>
            <p class="vista__precio">${pesos(v.precio)}</p>
          </div>
          <ul class="chips">${chips.map((c, n) => `<li${n ? '' : ' class="fuerte"'}>${esc(c)}</li>`).join('')}</ul>
          <p class="vista__desc">${esc(v.descripcion)}</p>

          <div class="bloque">
            <p class="bloque__cab"><span>Color · ${v.carta.length} tonos</span><b>${esc(t.nombre)}</b></p>
            <div class="tonos">
              ${v.carta.map(k => `<button type="button" class="tono${k === v.foto.cercano ? ' es-foto' : ''}" style="--c:${TONOS[k].hex}" data-elegir-tono="${k}" aria-pressed="${k === vista.tono}" aria-label="${esc(TONOS[k].nombre)}" title="${esc(TONOS[k].nombre)}"></button>`).join('')}
            </div>
            <p class="tono-nota"><i style="--c:${t.hex}"></i><span>${notaTono(v)}</span></p>
          </div>

          <div class="bloque">
            <p class="bloque__cab"><span>¿Cómo lo quieres?</span></p>
            <div class="modos">
              ${Object.entries(MODOS).map(([k, m]) => `<button type="button" class="modo" data-elegir-modo="${k}" aria-pressed="${k === vista.modo}"><b>${m.titulo}</b><span>${m.detalle}</span></button>`).join('')}
            </div>
          </div>

          ${accion}
        </div>
      </div>`;

    const info = $('.vista__info', p), cuerpo = $('.hoja__cuerpo', p);
    if (info) info.scrollTop = scroll;
    if (cuerpo) cuerpo.scrollTop = scrollC;
  }

  /* ---------- Selección ---------- */

  function actualizarContadores(latir) {
    $$('[data-contador]').forEach(c => {
      c.textContent = seleccion.length;
      c.classList.toggle('lleno', seleccion.length > 0);
      if (latir) { c.classList.remove('late'); void c.offsetWidth; c.classList.add('late'); }
    });
  }

  function agregar() {
    const ya = seleccion.find(i => i.id === vista.id && i.tono === vista.tono);
    if (ya) ya.modo = vista.modo; else seleccion.push({ id: vista.id, tono: vista.tono, modo: vista.modo });
    guardado.escribir(seleccion);
    actualizarContadores(true);
    vista.agregado = true;
    pintarVista(false);
    const c = $('[data-confirmacion]');
    if (c) { c.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); c.focus({ preventScroll: true }); }
  }

  function pintarSeleccion() {
    const p = paneles.seleccion;
    const barra = `<div class="hoja__barra"><span>Mi selección · ${seleccion.length}</span><button type="button" data-cerrar>Cerrar</button></div>`;
    if (!seleccion.length) {
      p.innerHTML = `${barra}
        <div class="hoja__cuerpo"><div class="sel__vacia">
          <h3>Todavía no guardas ningún vestido</h3>
          <p>Abre un modelo, elige tu tono y agrégalo. Tu selección es la lista que nos mandas por WhatsApp para coordinar una prueba o un envío.</p>
          <a class="btn btn--lleno" href="#catalogo" data-cerrar>Ver catálogo</a>
        </div></div>`;
      return;
    }
    const total = seleccion.reduce((s, i) => s + vestido(i.id).precio, 0);
    p.innerHTML = `${barra}
      <div class="hoja__cuerpo">
        <p class="sel__intro">Guardar no es comprar: esta es la lista que le envías a la tienda. Aquí no se paga nada.</p>
        ${seleccion.map((it, n) => {
          const v = vestido(it.id), t = TONOS[it.tono];
          return `<div class="sel__item">
            <img src="${v.fotos[0].src}" alt="" width="200" height="300">
            <div class="sel__datos">
              <div class="sel__linea"><p class="sel__nombre">${esc(v.nombre)}</p><p class="sel__precio">${pesos(v.precio)}</p></div>
              <p class="sel__tono"><i style="--c:${t.hex}"></i>${esc(t.nombre)} · Talla única</p>
              <div class="sel__modos" role="group" aria-label="Cómo lo quieres">
                ${Object.entries(MODOS).map(([k, m]) => `<button type="button" data-item-modo="${n}:${k}" aria-pressed="${k === it.modo}">${m.corto}</button>`).join('')}
              </div>
              <button type="button" class="sel__quitar" data-quitar="${n}">Quitar</button>
            </div>
          </div>`;
        }).join('')}
      </div>
      <div class="hoja__pie">
        <p class="sel__total"><span>Total</span><b>${pesos(total)}</b></p>
        <p class="sel__sig">Contáctanos por WhatsApp para coordinar tu prueba de vestido o un envío y revisar los métodos de pago.</p>
        <button type="button" class="btn btn--lleno btn--ancho btn--whatsapp" data-coordinar>Reserva y coordina por WhatsApp</button>
      </div>`;
  }

  /* ---------- Mensaje de WhatsApp (solo vista previa) ---------- */

  let modoGeneral = 'prueba';

  function textoMensaje() {
    if (!seleccion.length) {
      return modoGeneral === 'prueba'
        ? `Hola ${TIENDA}, quiero coordinar una prueba de vestido en el showroom.\n\n¿Qué días y horarios tienen disponibles?`
        : `Hola ${TIENDA}, quiero pedir un vestido con despacho a domicilio.\n\n¿Me cuentan disponibilidad de tonos, costo de envío y métodos de pago?`;
    }
    const lineas = seleccion.map((it, n) => {
      const v = vestido(it.id);
      return `${n + 1}. ${etiqueta(v)} · ${TONOS[it.tono].nombre} · Talla única`;
    }).join('\n');
    return `Hola, quiero coordinar:\n\n${lineas}\n\n¿Me confirman disponibilidad?`;
  }

  function linkWhatsApp() {
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(textoMensaje())}`;
  }

  function pintarMensaje() {
    const vacia = !seleccion.length;
    paneles.mensaje.innerHTML = `
      <div class="mensaje__cab">
        <h3>Tu mensaje, listo</h3>
        <p>${vacia ? 'Aún no guardas vestidos. Elige qué quieres coordinar o vuelve al catálogo y arma tu selección.' : 'Así le llegaría tu selección a la tienda. Revísala antes de enviarla.'}</p>
      </div>
      ${vacia ? `<div class="mensaje__modos" role="group" aria-label="Qué quieres coordinar">
        <button type="button" data-modo-general="prueba" aria-pressed="${modoGeneral === 'prueba'}">Prueba en showroom</button>
        <button type="button" data-modo-general="envio" aria-pressed="${modoGeneral === 'envio'}">Despacho a domicilio</button>
      </div>` : ''}
      <div class="chat">
        <p class="chat__para">Para: ${TIENDA} · WhatsApp +56 9 8277 2980</p>
        <p class="chat__burbuja" data-texto>${esc(textoMensaje())}</p>
      </div>
      <div class="mensaje__pie">
        <p class="mensaje__nota">Se abrirá WhatsApp con este mensaje ya escrito. Solo tienes que tocar enviar.</p>
        <div class="mensaje__botones">
          <a class="btn btn--lleno btn--whatsapp" href="${linkWhatsApp()}" target="_blank" rel="noopener">Enviar por WhatsApp</a>
          <button type="button" class="btn btn--linea" data-cerrar>Cerrar</button>
        </div>
      </div>`;
  }

  function coordinar(modo) {
    if (modo === 'prueba' || modo === 'envio') modoGeneral = modo;
    pintarMensaje();
    abrir('mensaje');
  }

  /* ---------- Aviso y lupa ---------- */

  const aviso = $('[data-aviso]');
  let tAviso;
  function avisar(txt) {
    aviso.textContent = txt; aviso.classList.add('visible');
    clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('visible'), 2200);
  }

  const lupa = $('[data-lupa]');
  function abrirLupa(src) { $('img', lupa).src = src; lupa.hidden = false; }
  lupa.addEventListener('click', () => { lupa.hidden = true; });

  /* ---------- Eventos ---------- */

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-ver],[data-abrir],[data-cerrar],[data-coordinar],[data-agregar],[data-elegir-tono],[data-elegir-modo],[data-quitar],[data-item-modo],[data-modo-general],[data-copiar],[data-lupa-src]');
    if (!el) return;

    if (el.dataset.lupaSrc) { abrirLupa(el.dataset.lupaSrc); return; }
    if (el.dataset.ver) { abrirVista(el.dataset.ver, el.dataset.tono); return; }
    if (el.dataset.abrir === 'seleccion') { pintarSeleccion(); abrir('seleccion'); return; }
    if ('cerrar' in el.dataset) { cerrar(); return; }
    if ('coordinar' in el.dataset) { coordinar(el.dataset.coordinar); return; }
    if ('agregar' in el.dataset) { agregar(); return; }
    if (el.dataset.elegirTono) { vista.tono = el.dataset.elegirTono; vista.agregado = false; pintarVista(false); return; }
    if (el.dataset.elegirModo) { vista.modo = el.dataset.elegirModo; vista.agregado = false; pintarVista(false); return; }
    if (el.dataset.quitar) {
      seleccion.splice(Number(el.dataset.quitar), 1); guardado.escribir(seleccion);
      actualizarContadores(); pintarSeleccion(); return;
    }
    if (el.dataset.itemModo) {
      const [n, m] = el.dataset.itemModo.split(':'); seleccion[Number(n)].modo = m; guardado.escribir(seleccion);
      pintarSeleccion(); return;
    }
    if (el.dataset.modoGeneral) { modoGeneral = el.dataset.modoGeneral; pintarMensaje(); return; }
    if ('copiar' in el.dataset) {
      const txt = textoMensaje();
      (navigator.clipboard?.writeText(txt) || Promise.reject()).then(() => avisar('Mensaje copiado'), () => avisar('Copia el texto manualmente'));
      return;
    }
  });

  velo.addEventListener('click', () => cerrar());
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!lupa.hidden) { lupa.hidden = true; return; }
    cerrar();
  });

  /* ---------- Inicio ---------- */

  pintarCatalogo();
  actualizarContadores();

  // Aparición suave al entrar en pantalla
  // El catálogo no se anima: los vestidos tienen que verse apenas carga la página.
  const marcar = $$('.pasos .titulo, .pasos__lista li, .doble__texto, .contacto .titulo, .contacto__lista li');
  if ('IntersectionObserver' in window) {
    const ojo = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('ya'); ojo.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    marcar.forEach((el, n) => { el.classList.add('aparece'); el.style.transitionDelay = (n % 4) * 70 + 'ms'; ojo.observe(el); });
  }
})();
