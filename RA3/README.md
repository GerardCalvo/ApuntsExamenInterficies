# RA3 – React Router i Integració Multimèdia

---

# 📘 PART TEÒRICA

## 1️⃣ Què és React Router?

React Router és una llibreria que permet gestionar la navegació en aplicacions React tipus SPA (Single Page Application).

Permet:
- Navegar entre components sense recarregar la pàgina.
- Gestionar l’historial del navegador.
- Crear rutes dinàmiques.

---

## 2️⃣ Components principals

- <BrowserRouter> → envolta tota l’aplicació i gestiona l’historial.
- <Routes> → conté totes les rutes.
- <Route> → defineix la relació ruta-component.
- <Link> / <NavLink> → permet navegar sense recàrrega.

---

## 3️⃣ Diferència entre <a> i <Link>

- <a> recarrega la pàgina.
- <Link> fa navegació interna (client-side routing).

---

## 4️⃣ Lazy Loading

Lazy loading carrega contingut només quan és necessari.

Millora:
- Rendiment.
- Temps de càrrega inicial.
- Experiència d’usuari.

S’utilitza amb:
loading="lazy"

---

## 5️⃣ Compatibilitat multimèdia

Per garantir compatibilitat entre navegadors:

Àudio:
- MP3
- OGG

Vídeo:
- MP4
- WebM

---

# 💻 PART PRÀCTICA

---

## 🔹 Exercici 1 – Sistema de rutes i menú

### 📝 Enunciat

Configurar React Router amb:

- Ruta "/"
- Ruta "/about"
- Ruta "/contact"
- Navbar visible sempre
- Navegació sense recàrrega
- Estil actiu a la ruta actual

### ✅ Fitxers de solució

- exercici1-App.jsx
- exercici1-Navbar.jsx

---

## 🔹 Exercici 2 – Integració multimèdia optimitzada

### 📝 Enunciat

Crear:

- Galeria d’imatges optimitzades (WebP + alt + lazy)
- Component d’àudio (MP3 + OGG + controls)
- Component de vídeo (MP4 + WebM + controls + lazy)
- Components independents correctament importats

### ✅ Fitxers de solució

- exercici2-Gallery.jsx
- exercici2-AudioPlayer.jsx
- exercici2-VideoPlayer.jsx

---

# 🎯 OBJECTIU RA3

Demostrar:

- Navegació SPA amb React Router.
- Organització correcta en components.
- Integració multimèdia optimitzada.
- Accessibilitat i compatibilitat cross-browser.