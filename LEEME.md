# Simlá · prototipo de catálogo (solo frontend)

Cáscara visual navegable de la boutique de vestidos de fiesta. No tiene backend, cobros ni envío real por WhatsApp.

## Verlo

```bash
node servidor.mjs
```

Abre `http://localhost:4747`. Desde el celular, en la misma red wifi: `http://<IP-del-computador>:4747`.

## Compartirlo como archivo

`compartir/simla-prototipo.html` es el sitio completo en un solo archivo (fotos, estilos y fuentes adentro). Se manda por correo, WhatsApp o Drive y se abre con doble clic en un computador. Después de cada cambio hay que regenerarlo:

```bash
python3 -I herramientas/empaquetar.py . compartir/simla-prototipo.html
```

## Fotos

Desde el 1-dic-2026 las ocho fotos de los vestidos son las reales que mandó la tienda, recortadas en vertical 2:3 sin la cara (corte en el cuello, ruedo a ~95 % del alto, mismo zoom en todas). Las primeras versiones generadas con Higgsfield quedaron en `fotos/anteriores`. La capa usa sus fotos oficiales (`Capa_frente.jpeg` y `Capa_lado.jpeg`, formato 4:5). La foto del perchero que se usó antes no era oficial y quedó en `fotos/anteriores`. Su carta de colores está por confirmar.

Fotos en uso:

`Dalia_frente_real.jpeg`, `Dalia_tres_cuartos_real.jpeg`, `Atenea_frente_real_zoom.jpeg`, `Atenea_espalda_real_zoom.jpeg`, `Lazo_frente_real.jpeg`, `Lazo_espalda_real.jpeg`, `Lily_frente_real.jpeg`, `Lily_espalda_real.jpeg`.

Al cambiar una foto conviene usar un nombre nuevo y actualizarlo en `js/app.js` e `index.html`: si se deja el mismo nombre, el navegador puede seguir mostrando la foto anterior guardada en memoria.

Formato vertical 2:3. Si el fondo de las nuevas es otro, cambiar `--estudio` en `css/estilos.css`.
## Dónde se edita

- `js/app.js`: vestidos, precios referenciales, carta de colores y textos de cada ficha (al inicio del archivo).
- `css/estilos.css`: colores y tipografías (variables al inicio). Diseño minimalista: blanco cálido, Boska 300 para títulos y Switzer para texto.
- `index.html`: portada, pasos, showroom y contacto.

## Por confirmar

Precios, nombres de los tonos, número de WhatsApp, dirección y horarios del showroom.

## Publicar

Proyecto personal: el código vive en un repositorio de GitHub propio y se publica con Vercel (plan Hobby, gratis para uso personal; para uso comercial Vercel pide el plan Pro). Las fotos viejas (`fotos/anteriores`) y el archivo de `compartir/` no se suben al repositorio.
