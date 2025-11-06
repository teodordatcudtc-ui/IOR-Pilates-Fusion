# IOR Pilates Fusion - Site Premium

Site modern și premium pentru studio-ul de pilates IOR Pilates Fusion, construit cu Next.js 14, TypeScript, Tailwind CSS și animații interactive.

## 🚀 Caracteristici

- **Design Premium**: Culori feminine (roz pudrat, crem) cu accente portocalii
- **Animații Interactive**: Framer Motion, GSAP, AOS pentru efecte spectaculoase
- **Responsive**: Optimizat pentru toate dispozitivele
- **SEO Optimizat**: Meta tags complete, Open Graph pentru social media
- **Performanță**: Lazy loading, optimizări pentru viteza de încărcare
- **Componente Moderne**: Carusel testimoniale, formulare animate, card-uri interactive

## 📋 Structura Proiectului

```
ior-pilates-fusion/
├── app/
│   ├── layout.tsx          # Layout principal cu Navigation și Footer
│   ├── page.tsx            # Pagina principală (Acasă)
│   ├── despre-noi/         # Pagina Despre noi
│   ├── servicii/           # Pagina Servicii
│   ├── program/            # Pagina Program
│   ├── contact/            # Pagina Contact
│   └── globals.css         # Stiluri globale
├── components/
│   ├── Navigation.tsx      # Navigare sticky cu animații
│   ├── Footer.tsx          # Footer cu informații de contact
│   ├── Preloader.tsx       # Preloader elegant
│   ├── HeroBanner.tsx      # Banner principal animat
│   ├── ServicesPreview.tsx # Preview servicii
│   ├── TestimonialsCarousel.tsx # Carusel testimoniale
│   ├── SpecialOffers.tsx   # Pachete speciale
│   ├── CTA.tsx            # Call-to-action
│   ├── BookingForm.tsx    # Formular rezervare
│   └── ContactForm.tsx    # Formular contact
└── package.json
```

## 🛠️ Instalare și Rulare

### 1. Instalează dependențele

```bash
npm install
```

sau

```bash
yarn install
```

### 2. Rulează serverul de dezvoltare

```bash
npm run dev
```

sau

```bash
yarn dev
```

Site-ul va fi disponibil la [http://localhost:3000](http://localhost:3000)

### 3. Build pentru producție

```bash
npm run build
npm start
```

## 📦 Dependențe Principale

- **Next.js 14**: Framework React pentru producție
- **TypeScript**: Type safety
- **Tailwind CSS**: Stilizare utility-first
- **Framer Motion**: Animații fluide și interactive
- **GSAP**: Animații avansate pentru banner
- **AOS**: Animații la scroll
- **Swiper**: Carusel pentru testimoniale
- **React Icons**: Iconițe moderne

## 🎨 Culori și Design

### Paleta de culori:
- **Roz pudrat**: `#F5E6E8` (pink-pastel)
- **Roz soft**: `#E8D5D9` (pink-soft)
- **Crem**: `#FAF7F2` (cream)
- **Portocaliu accent**: `#FF8C69` (orange-accent)
- **Portocaliu închis**: `#FF6B47` (orange-dark)
- **Portocaliu deschis**: `#FFB89A` (orange-light)

### Fonturi:
- **Display**: Playfair Display (pentru titluri)
- **Sans**: Inter (pentru text)

## 📱 Pagini Disponibile

1. **Acasă** (`/`) - Banner animat, preview servicii, testimoniale, oferte
2. **Despre noi** (`/despre-noi`) - Misiune, valori, statistici
3. **Servicii** (`/servicii`) - Toate tipurile de clase de pilates
4. **Program** (`/program`) - Program săptămânal și rezervări
5. **Contact** (`/contact`) - Informații contact, hartă Google, formular

## 🔧 Configurare

### Informații de contact (actualizate în componente):
- **Telefon**: 0747 452 837
- **Adresă**: Drumul Fermei 123, Popești-Leordeni 077160
- **Instagram**: [@iorpilatesfusion](https://www.instagram.com/iorpilatesfusion/)

### SEO:
Meta tags-urile sunt configurate în `app/layout.tsx`. Poți actualiza:
- Title
- Description
- Keywords
- Open Graph tags

## 🎯 Funcționalități Premium

- ✅ Navigare sticky cu animații la hover
- ✅ Preloader elegant cu logo animat
- ✅ Banner hero cu efecte parallax
- ✅ Card-uri interactive cu hover effects
- ✅ Carusel testimoniale cu Swiper
- ✅ Formulare animate cu validare
- ✅ Animații la scroll (fade-in, slide-in)
- ✅ Micro-interacțiuni pe butoane
- ✅ Responsive design complet
- ✅ Optimizări pentru performanță

## 📝 Note Importante

1. **Imagini**: Site-ul folosește imagini de la Unsplash pentru demo. Înlocuiește-le cu imagini reale ale studioului.

2. **Formulare**: Formularele sunt configurate pentru a loga datele în consolă. Pentru producție, conectează-le la un backend sau serviciu de email (ex: SendGrid, Resend).

3. **Google Maps**: Harta este deja integrată cu iframe-ul furnizat.

4. **Testimoniale**: Testimonialele sunt exemple. Înlocuiește-le cu testimoniale reale.

## 🚀 Deployment

Site-ul poate fi deployat pe:
- **Vercel** (recomandat pentru Next.js)
- **Netlify**
- **AWS Amplify**
- Orice platformă care suportă Next.js

Pentru Vercel:
```bash
npm install -g vercel
vercel
```

## 📄 Licență

Acest proiect este creat pentru IOR Pilates Fusion.

---

**Creat cu ❤️ pentru IOR Pilates Fusion**

