# Rutina en Casa · Opción A (70 min)

App web estática para seguir la rutina de entrenamiento en casa: pedaleador compacto, set de 5 bandas circulares (Amarilla, Roja, Negra, Violeta, Verde), pesa rusa blanda de 6 kg, soga para saltar y colchoneta.

## Qué hace

- **Hoy**: checklist de la sesión por bloques (entrada en calor → 3 vueltas de pie/silla → 3 vueltas en colchoneta → 40 min de cardio → elongación), con reps y banda editables por vuelta. Dos ejercicios tienen alternativa que se elige por sesión: **Peso muerto con banda, Peso muerto 6 kg o Swing 6 kg** y **Dead Bug o Twist 6 kg**. El Swing alto y el Pullover de 6 kg son fijos en la colchoneta.
- **Temporizador guiado** con pitidos y vibración: entrada en calor (4 min de pedaleador + 2×20 s de soga), 40 min de fondo constante (35 + 5) o intervalos con soga (15 + 3×(2 min pesado, 30 s soga, 30 s pausa) + 16), descansos de 45 s y elongaciones. Mantiene la pantalla encendida cuando el navegador lo permite.
- **Ejercicios**: guía de resistencia de las bandas, ficha técnica de cada ejercicio con la adaptación biomecánica, búsqueda directa en YouTube Shorts y la opción de fijar **tu propio video de referencia** (link de YouTube/Shorts o GIF/MP4 por https).
- **Historial**: sesiones por semana (meta 3 a 4), RPE promedio, bandas usadas y notas. Se exporta e importa como JSON.
- Recuerda la última banda que usaste en cada ejercicio para la próxima sesión.

Los datos se guardan en el `localStorage` del navegador y, si conectás GitHub, se sincronizan con un **Gist secreto** de tu cuenta.

## Sincronización con GitHub (pestaña Cuenta)

No hay botón OAuth: el flujo OAuth de GitHub necesita un `client_secret` y su intercambio de tokens no admite CORS, así que no se puede completar desde un sitio estático sin un backend. En su lugar se usa un **token personal fine-grained** con el permiso mínimo:

1. Con la sesión iniciada en la cuenta que vas a usar, entrá a <https://github.com/settings/personal-access-tokens/new>.
2. **Repository access:** Public repositories. **Permissions → Account → Gists:** Read and write. Nada más.
3. Pegá el token en la pestaña **Cuenta** de cada dispositivo.

La app busca un gist con el archivo `rutina-casa-data.json` y, si no existe, lo crea como secreto. Las sesiones se unen por id entre dispositivos (los borrados se propagan). Videos, bandas y la **sesión en curso**: gana el cambio más reciente. Así podés empezar la sesión en la compu y seguirla en el celular; al guardarla o descartarla en uno, se cierra en todos.

El token queda en el `localStorage` de cada dispositivo. Si perdés uno, revocá el token en GitHub.

## Publicar en GitHub Pages

```bash
git init
git add .
git commit -m "feat: rutina en casa tracker"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/rutina-casa.git
git push -u origin main
```

Después, en GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.
Queda en `https://<tu-usuario>.github.io/rutina-casa/`.

En el celular, abrila y usá "Agregar a pantalla de inicio" para tenerla como app.

## Probar en local

Cualquier servidor estático sirve, por ejemplo:

```bash
npx serve .
# o
python -m http.server 8000
```

## GIFs propios

Ver [`media/README.md`](media/README.md).

## Estructura

```
index.html            layout y contenedores
styles.css            estilos (claro/oscuro automático)
app.js                datos de la rutina, vistas, temporizador y persistencia
manifest.webmanifest  instalación en el celular
media/                GIFs opcionales por ejercicio
```

> Esta rutina no reemplaza la indicación de un profesional de la salud.
