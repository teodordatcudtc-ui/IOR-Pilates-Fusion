# 📋 Instrucțiuni de Instalare și Rulare

## 🚀 Pași Rapizi

### 1. Instalează Node.js
Asigură-te că ai Node.js instalat (versiunea 18 sau mai nouă).
Verifică cu: `node --version`

### 2. Instalează Dependențele
Deschide terminalul în folderul proiectului și rulează:

```bash
npm install
```

Această comandă va instala toate dependențele necesare:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (animații)
- GSAP (animații avansate)
- AOS (animații la scroll)
- Swiper (carusel)
- React Icons

### 3. Rulează Site-ul în Modul Dezvoltare

```bash
npm run dev
```

Site-ul va fi disponibil la: **http://localhost:3000**

Deschide browserul și accesează adresa pentru a vedea site-ul.

### 4. Build pentru Producție (Opțional)

Pentru a crea o versiune optimizată pentru producție:

```bash
npm run build
npm start
```

## 📁 Structura Fișierelor

```
ior-pilates-fusion/
├── app/                    # Paginile Next.js
│   ├── page.tsx            # Pagina principală (Acasă)
│   ├── despre-noi/         # Pagina Despre noi
│   ├── servicii/           # Pagina Servicii
│   ├── program/            # Pagina Program
│   ├── contact/            # Pagina Contact
│   └── layout.tsx          # Layout principal
├── components/             # Componente reutilizabile
│   ├── Navigation.tsx      # Meniul de navigare
│   ├── Footer.tsx          # Footer-ul
│   ├── HeroBanner.tsx      # Banner principal
│   └── ...                 # Alte componente
└── package.json            # Dependențe proiect
```

## 🎨 Personalizare

### Schimbă Imagini
Imaginile curente sunt de la Unsplash (pentru demo). Pentru a folosi imagini reale:

1. Adaugă imaginile în folderul `public/images/`
2. Actualizează URL-urile în componentele respective:
   - `components/HeroBanner.tsx`
   - `components/ServicesPreview.tsx`
   - `app/servicii/page.tsx`

### Actualizează Testimoniale
Testimonialele sunt în `components/TestimonialsCarousel.tsx`. 
Înlocuiește-le cu testimoniale reale de la clienți.

### Conectează Formularele
Formularele (BookingForm, ContactForm) sunt configurate să logheze datele în consolă.
Pentru producție, conectează-le la:
- Un backend API
- Un serviciu de email (SendGrid, Resend, etc.)
- Un serviciu de form handling (Formspree, Netlify Forms)

## 🔧 Comenzi Disponibile

- `npm run dev` - Rulează serverul de dezvoltare
- `npm run build` - Creează build pentru producție
- `npm start` - Rulează build-ul de producție
- `npm run lint` - Verifică erorile de cod

## 🌐 Deployment

### Vercel (Recomandat)
1. Creează cont pe [vercel.com](https://vercel.com)
2. Conectează repository-ul GitHub
3. Vercel va detecta automat Next.js și va face deploy

### Netlify
1. Creează cont pe [netlify.com](https://netlify.com)
2. Conectează repository-ul
3. Setează build command: `npm run build`
4. Setează publish directory: `.next`

## ⚠️ Probleme Comune

### Eroare: "Module not found"
Rulează din nou: `npm install`

### Port 3000 ocupat
Next.js va încerca automat alt port sau poți specifica:
```bash
npm run dev -- -p 3001
```

### Erori TypeScript
Verifică că ai instalat toate dependențele:
```bash
npm install --save-dev @types/node @types/react @types/react-dom
```

## 📞 Suport

Pentru întrebări sau probleme, verifică:
- [Documentația Next.js](https://nextjs.org/docs)
- [Documentația Tailwind CSS](https://tailwindcss.com/docs)
- [Documentația Framer Motion](https://www.framer.com/motion/)

---

**Succes cu site-ul! 🎉**

