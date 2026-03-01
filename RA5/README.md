# RA5 – Accessibilitat i SEO

---

# 📘 TEORIA

## 1️⃣ Fonaments de l’Accessibilitat

**WCAG** significa *Web Content Accessibility Guidelines*.  
Són unes directrius creades pel W3C per garantir l’accessibilitat web.

### Aplicació legal
- Directiva Europea d’Accessibilitat Web.
- Reial Decret 1112/2018 a Espanya.
- Nivell exigit habitualment: **WCAG 2.1 AA**.

### Diferència entre Nivell A i Nivell AA
- **A:** requisits mínims.
- **AA:** nivell estàndard exigit legalment.

---

## 2️⃣ Principis WCAG – POUR

- Perceptible  
- Operable  
- Comprensible  
- Robust  

Exemple: Perceptible → text alternatiu a imatges.

---

## 3️⃣ SEO i Motors de Cerca

### SEO vs SEM
- SEO → resultats orgànics, llarg termini.
- SEM → resultats patrocinats, immediat.

### Crawling
Descobriment de pàgines per part dels bots.

### Indexació
Emmagatzematge del contingut descobert.

---

## 4️⃣ Arxius SEO

### robots.txt
Controla quines rutes poden rastrejar els bots.

### sitemap.xml
Proporciona URL, prioritat i data d’actualització.

---

# 🟢 PART PRÀCTICA

---

## 🔹 Exercici 1 – Desenvolupament d’un Component Accessible (3 punts)

### 📝 Enunciat

Dissenyar el codi HTML d’un component de “Subscripció a la Newsletter” complint WCAG nivell AA.

Ha d’incloure:
- `<h2>` amb “Subscriu-te”
- Text descriptiu
- Input de correu correctament associat amb `<label>`
- Botó només amb icona però accessible amb `aria-label`
- Estructura base HTML amb:
  - `lang="ca"`
  - `<meta charset="UTF-8">`
  - `<title>`
  - `<meta description>`
  - `<h1>` abans del component

### ✅ Fitxers de solució

- `exercici1-component.html`
- `exercici1-base.html`

---

## 🔹 Exercici 2 – Diagnòstic i Refactorització (4 punts)

### 📝 Enunciat

Analitzar un codi HTML amb errors d’accessibilitat:
- Detectar mínim 5 errors segons WCAG.
- Refactoritzar aplicant HTML semàntic i accessibilitat nativa.

### ✅ Fitxer de solució

- `exercici2-refactor.html`

---

# 🎯 OBJECTIU RA5

Aplicar criteris WCAG 2.1 AA i bones pràctiques SEO on-page.