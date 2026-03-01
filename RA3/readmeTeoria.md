# RA3 – React Router i Contingut Multimèdia

---

# PART 1 – React Router DOM

## React Router

React Router permet crear aplicacions SPA (Single Page Application) amb navegació sense recàrrega.

### Components principals

- **<BrowserRouter>**
  Envolta tota l’aplicació i gestiona l’historial.

- **<Routes>**
  Conté totes les rutes.

- **<Route>**
  Defineix quina ruta carrega quin component.

- **<Link>**
  Permet navegar sense recarregar la pàgina.

---

## Bones pràctiques de navegació

- El menú ha d’estar dins de `<BrowserRouter>`.
- Ha de romandre visible sempre.
- La navegació no ha de recarregar la pàgina.
- Es pot aplicar estil actiu amb `NavLink` o detecció de ruta activa.

---

# PART 2 – Integració Multimèdia en React

## Galeria d’imatges

Bones pràctiques:

- Utilitzar formats moderns (WebP o AVIF).
- Compressió i redimensió segons pantalla.
- Atribut `alt` obligatori.
- `srcset` per diferents resolucions.
- `loading="lazy"` per optimitzar rendiment.

---

## Àudio

- Component independent (AudioPlayer).
- Formats MP3 i OGG per compatibilitat.
- Atribut `controls`.
- Fallback per navegadors antics.

---

## Vídeo

- Formats MP4 i WebM.
- Controls activats.
- Subtítols per accessibilitat.
- Evitar autoplay amb so.
- Lazy loading si no és contingut principal.

---

## Organització en Components

Cada tipus multimèdia ha de ser un component independent:

- Gallery.jsx
- AudioPlayer.jsx
- VideoPlayer.jsx

Importats correctament dins App.jsx.

---

## Optimització

- Compressió de fitxers multimèdia.
- Verificar compatibilitat amb CanIUse.
- Aplicar criteris d’accessibilitat (alt, subtítols, controls visibles).