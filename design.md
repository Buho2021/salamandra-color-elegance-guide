# Sistema de diseño actual — Salamandra, fase 1

Fuente única de estilo: los bloques de este documento alimentan automáticamente los tokens CSS, la escala Tailwind y los estilos del quiz. Cambiar aquí los valores, nunca en las copias generadas. Esta fase conserva todos los valores existentes, incluidos radios amplios y espaciado de letras heredados; no es un rediseño.

## Colores, fuentes y sombras de marca
Valores HSL exactos (h s% l%), consumidos mediante hsl(var(--token)); los colores de signos son HEX exactos. El bloque incluye el tema claro y sus sustituciones oscuras.

```css site-tokens
@layer base {
  :root {
    /* Brand Colors - Elegant Feminine Palette */
    --background: 0 0% 100%;
    --foreground: 25 30% 15%;

    --card: 45 30% 97%;
    --card-foreground: 25 30% 15%;

    --popover: 0 0% 100%;
    --popover-foreground: 25 30% 15%;

    /* Primary - Soft Rose */
    --primary: 345 70% 88%;
    --primary-foreground: 25 30% 15%;

    /* Secondary - Soft Lemon */
    --secondary: 48 60% 93%;
    --secondary-foreground: 25 30% 15%;

    /* Muted - Beige */
    --muted: 40 30% 94%;
    --muted-foreground: 25 15% 40%;

    /* Accent - Capri Blue */
    --accent: 200 60% 90%;
    --accent-foreground: 25 30% 15%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 40 25% 85%;
    --input: 40 25% 85%;
    --ring: 345 50% 65%;

    --radius: 0.5rem;
    --overlay: 0 0% 0%;
    --font-heading: "Cormorant Garamond", Georgia, serif;
    --font-body: "Outfit", system-ui, sans-serif;
    --font-editorial: "Fraunces", Georgia, serif;
    --font-mono: "IBM Plex Mono", monospace;
    --shadow-elegant: 0 4px 30px -5px hsl(var(--charcoal) / 0.08);
    --shadow-lift: 0 12px 40px -10px hsl(var(--charcoal) / 0.12);

    /* Custom brand colors */
    --rose: 345 70% 88%;
    --rose-dark: 345 50% 65%;
    --lemon: 48 60% 93%;
    --capri: 200 60% 90%;
    --beige: 40 30% 94%;
    --cream: 45 40% 96%;
    --charcoal: 25 30% 15%;
    --taupe: 25 15% 40%;
    --zodiac-gold: 43 55% 53%;
    --showcase-wine: 352 41% 39%;
    --showcase-gold: 36 56% 42%;
    --showcase-on-wine: 45 40% 96%;
    --showcase-on-gold: 0 0% 100%;
    --showcase-photo: 0 0% 85%;
    /* Upcycling — acentos vivos exclusivos de las secciones Upcycling */
    --upcycling-fuchsia: 322 90% 58%;
    --upcycling-neon: 96 100% 58%;
    --upcycling-turquoise: 176 80% 48%;

    --sign-aries: #C0392B;
    --sign-tauro: #4C7A4C;
    --sign-geminis: #E3B505;
    --sign-cancer: #F5F1E8;
    --sign-leo: #C9A227;
    --sign-virgo: #6B7A3F;
    --sign-libra: #E8A0BF;
    --sign-escorpio: #6E1423;
    --sign-sagitario: #7D5BA6;
    --sign-capricornio: #4A4A4A;
    --sign-acuario: #2E86DE;
    --sign-piscis: #3FA796;
    /* Sidebar */
    --sidebar-background: 45 40% 96%;
    --sidebar-foreground: 25 30% 15%;
    --sidebar-primary: 345 50% 65%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 200 60% 90%;
    --sidebar-accent-foreground: 25 30% 15%;
    --sidebar-border: 40 25% 85%;
    --sidebar-ring: 345 50% 65%;
  }

  .dark {
    --background: 30 10% 10%;
    --foreground: 45 30% 95%;
    --card: 30 10% 15%;
    --card-foreground: 45 30% 95%;
    --popover: 30 10% 12%;
    --popover-foreground: 45 30% 95%;
    --primary: 345 45% 65%;
    --primary-foreground: 30 10% 10%;
    --secondary: 48 30% 25%;
    --secondary-foreground: 45 30% 95%;
    --muted: 30 15% 20%;
    --muted-foreground: 40 15% 65%;
    --accent: 200 40% 30%;
    --accent-foreground: 45 30% 95%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 45 30% 95%;
    --border: 30 15% 25%;
    --input: 30 15% 25%;
    --ring: 345 45% 65%;
    --sidebar-background: 30 10% 12%;
    --sidebar-foreground: 45 30% 95%;
    --sidebar-primary: 345 45% 65%;
    --sidebar-primary-foreground: 30 10% 10%;
    --sidebar-accent: 200 40% 30%;
    --sidebar-accent-foreground: 45 30% 95%;
    --sidebar-border: 30 15% 25%;
    --sidebar-ring: 345 45% 65%;
  }
}


```

## Escalas de tamaños, espacios, radios y sombras
Un rem equivale a 16px. La escala de espacios incluye medios pasos (1 = 4px, 1.5 = 6px, 6 = 24px, 16 = 64px). Tamaños de texto y alturas de línea conservan Tailwind 3: xs 12px, sm 14px, base 16px, lg 18px, xl 20px, 2xl 24px, 3xl 30px, 4xl 36px, 5xl 48px, 6xl 60px, 7xl 72px.

```json tailwind-tokens
{
  "spacing": {
    "0": "0px",
    "1": "0.25rem",
    "2": "0.5rem",
    "3": "0.75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "7": "1.75rem",
    "8": "2rem",
    "9": "2.25rem",
    "10": "2.5rem",
    "11": "2.75rem",
    "12": "3rem",
    "14": "3.5rem",
    "16": "4rem",
    "20": "5rem",
    "24": "6rem",
    "28": "7rem",
    "32": "8rem",
    "36": "9rem",
    "40": "10rem",
    "44": "11rem",
    "48": "12rem",
    "52": "13rem",
    "56": "14rem",
    "60": "15rem",
    "64": "16rem",
    "72": "18rem",
    "80": "20rem",
    "96": "24rem",
    "px": "1px",
    "0.5": "0.125rem",
    "1.5": "0.375rem",
    "2.5": "0.625rem",
    "3.5": "0.875rem"
  },
  "fontSize": {
    "xs": [
      "0.75rem",
      {
        "lineHeight": "1rem"
      }
    ],
    "sm": [
      "0.875rem",
      {
        "lineHeight": "1.25rem"
      }
    ],
    "base": [
      "1rem",
      {
        "lineHeight": "1.5rem"
      }
    ],
    "lg": [
      "1.125rem",
      {
        "lineHeight": "1.75rem"
      }
    ],
    "xl": [
      "1.25rem",
      {
        "lineHeight": "1.75rem"
      }
    ],
    "2xl": [
      "1.5rem",
      {
        "lineHeight": "2rem"
      }
    ],
    "3xl": [
      "1.875rem",
      {
        "lineHeight": "2.25rem"
      }
    ],
    "4xl": [
      "2.25rem",
      {
        "lineHeight": "2.5rem"
      }
    ],
    "5xl": [
      "3rem",
      {
        "lineHeight": "1"
      }
    ],
    "6xl": [
      "3.75rem",
      {
        "lineHeight": "1"
      }
    ],
    "7xl": [
      "4.5rem",
      {
        "lineHeight": "1"
      }
    ],
    "8xl": [
      "6rem",
      {
        "lineHeight": "1"
      }
    ],
    "9xl": [
      "8rem",
      {
        "lineHeight": "1"
      }
    ]
  },
  "lineHeight": {
    "3": ".75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "7": "1.75rem",
    "8": "2rem",
    "9": "2.25rem",
    "10": "2.5rem",
    "none": "1",
    "tight": "1.25",
    "snug": "1.375",
    "normal": "1.5",
    "relaxed": "1.625",
    "loose": "2"
  },
  "letterSpacing": {
    "tighter": "-0.05em",
    "tight": "-0.025em",
    "normal": "0em",
    "wide": "0.025em",
    "wider": "0.05em",
    "widest": "0.1em"
  },
  "boxShadow": {
    "sm": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    "DEFAULT": "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    "md": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    "lg": "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    "xl": "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    "inner": "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
    "none": "none"
  },
  "screens": {
    "sm": "640px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px",
    "2xl": "1536px"
  },
  "fontFamily": {
    "heading": [
      "var(--font-heading)"
    ],
    "body": [
      "var(--font-body)"
    ]
  },
  "borderRadius": {
    "none": "0px",
    "sm": "calc(var(--radius) - 4px)",
    "DEFAULT": "0.25rem",
    "md": "calc(var(--radius) - 2px)",
    "lg": "var(--radius)",
    "xl": "0.75rem",
    "2xl": "1rem",
    "3xl": "1.5rem",
    "full": "9999px"
  },
  "maxWidth": {
    "0": "0px",
    "1": "0.25rem",
    "2": "0.5rem",
    "3": "0.75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "7": "1.75rem",
    "8": "2rem",
    "9": "2.25rem",
    "10": "2.5rem",
    "11": "2.75rem",
    "12": "3rem",
    "14": "3.5rem",
    "16": "4rem",
    "20": "5rem",
    "24": "6rem",
    "28": "7rem",
    "32": "8rem",
    "36": "9rem",
    "40": "10rem",
    "44": "11rem",
    "48": "12rem",
    "52": "13rem",
    "56": "14rem",
    "60": "15rem",
    "64": "16rem",
    "72": "18rem",
    "80": "20rem",
    "96": "24rem",
    "px": "1px",
    "0.5": "0.125rem",
    "1.5": "0.375rem",
    "2.5": "0.625rem",
    "3.5": "0.875rem",
    "none": "none",
    "xs": "20rem",
    "sm": "24rem",
    "md": "28rem",
    "lg": "32rem",
    "xl": "36rem",
    "2xl": "42rem",
    "3xl": "48rem",
    "4xl": "56rem",
    "5xl": "64rem",
    "6xl": "72rem",
    "7xl": "80rem",
    "full": "100%",
    "min": "min-content",
    "max": "max-content",
    "fit": "fit-content",
    "prose": "65ch",
    "screen-sm": "640px",
    "screen-md": "768px",
    "screen-lg": "1024px",
    "screen-xl": "1280px",
    "screen-2xl": "1536px"
  }
}
```

## Composición existente
- Secciones: px-6 py-16; desde md px-12 py-24; desde lg px-24 py-32.
- Contenedor estrecho: max-w-5xl = 1024px centrado. Contenedor general: 32px a cada lado, máximo 1400px.
- Títulos generales: Cormorant Garamond 500; texto Outfit 300–600. Editorial: Fraunces 400–600 e IBM Plex Mono 400–500. Quiz: Fraunces y Karla 400–700.
- Bordes 1px; contorno de botones 2px; anillo de foco 2px con separación 2px.
- Radios de marca: sm 4px, md 6px, lg 8px. Heredados: xl 12px, 2xl 16px, 3xl 24px, full 9999px.
- Upcycling: única excepción cromática del sitio. Fondo overlay (negro), texto cream y acentos fucsia, verde neón y turquesa (tokens --upcycling-*), solo dentro de las secciones Upcycling; botón variante upcycling.
- Galerías: fotos de estudio con fondo negro en tarjetas overlay con object-contain; mosaico editorial en columnas con proporción natural; lightbox con fondo overlay.
- Membresía: botón variante membership (relleno charcoal, texto crema) para el acceso destacado del menú; barra superior de anuncio en charcoal con texto crema.
- Transiciones generales 300ms; elevación 500ms, -4px. Botones elevados -2px. Se conservan las animaciones actuales.

## Botones
Todos utilizan Button y estas variantes; la tabla siguiente es la definición consumida por la aplicación. Base: flex en línea, centrado, gap-2, texto sm/500, sin salto por defecto, transición 300ms, foco con ring; deshabilitado 50% y sin interacción. Tamaños: default 40px/16px horizontal/8px vertical; sm 36px/12px horizontal; lg 44px/32px horizontal; xl 56px/40px horizontal/texto 16px; icon 40×40px.

```json button-tokens
{
  "variant": {
    "default": "bg-primary text-primary-foreground hover:bg-primary/90 rounded-full",
    "destructive": "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-md",
    "outline": "border-2 border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background rounded-full",
    "secondary": "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-full",
    "ghost": "hover:bg-accent hover:text-accent-foreground rounded-md",
    "link": "text-foreground underline-offset-4 hover:underline",
    "hero": "bg-foreground text-background hover:bg-foreground/90 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 font-medium tracking-wide",
    "showcase": "showcase-button rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 font-medium",
    "heroOutline": "border-2 border-foreground/20 bg-background/80 backdrop-blur-sm text-foreground hover:bg-foreground hover:text-background rounded-full font-medium tracking-wide",
    "elegant": "bg-primary text-foreground hover:bg-primary/80 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 font-medium tracking-wide",
    "upcycling": "bg-upcycling-neon text-overlay hover:bg-upcycling-neon/90 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 font-medium tracking-wide",
    "membership": "bg-charcoal text-cream hover:bg-charcoal/90 rounded-full shadow-sm hover:shadow-md font-medium tracking-normal"
  },
  "size": {
    "default": "h-10 px-4 py-2",
    "sm": "h-9 rounded-md px-3",
    "lg": "h-11 rounded-md px-8",
    "xl": "h-14 px-10 text-base",
    "icon": "h-10 w-10"
  }
}
```

## Quiz: estilos y tokens originales aislados
El quiz mantiene su diseño, textos, lógica y datos cromáticos intactos. Sus muestras de piel/ojos/cabello, estaciones, signos y tendencias son datos del diagnóstico, no colores de interfaz; no sustituirlas por la paleta de marca. Las dos entradas del quiz usan la misma hoja generada de este bloque. Aquí se conservan tamaños (incluidos los clamp originales), espacios, radios (2–22px y píldora 999px), sombras y los temas claro/oscuro.

```css quiz-styles


  :root{
    --ink:#2B1A22;
    --ink-soft:#5B4550;
    --paper:#F1E6D6;
    --surface:#FFFDF9;
    --surface-2:#FBF3E7;
    --gold:#A9782F;
    --wine:#8E3B46;
    --sage:#5E6E45;
    --line: rgba(43,26,34,0.16);
    --shadow: rgba(43,26,34,0.12);
    color-scheme: light;
  }
  @media (prefers-color-scheme: dark){
    :root:not([data-theme="light"]){
      --ink:#F1E6D6;
      --ink-soft:#C9B8A8;
      --paper:#241722;
      --surface:#2F1F2C;
      --surface-2:#382533;
      --gold:#D3A65A;
      --wine:#D68A94;
      --sage:#9CB07C;
      --line: rgba(241,230,214,0.16);
      --shadow: rgba(0,0,0,0.35);
      color-scheme: dark;
    }
  }
  :root[data-theme="dark"]{
    --ink:#F1E6D6;
    --ink-soft:#C9B8A8;
    --paper:#241722;
    --surface:#2F1F2C;
    --surface-2:#382533;
    --gold:#D3A65A;
    --wine:#D68A94;
    --sage:#9CB07C;
    --line: rgba(241,230,214,0.16);
    --shadow: rgba(0,0,0,0.35);
    color-scheme: dark;
  }

  *{box-sizing:border-box;}
  body{
    margin:0;
    background:var(--paper);
    color:var(--ink);
    font-family:'Karla', ui-sans-serif, system-ui, sans-serif;
    padding-inline: max(16px, calc((100vw - 760px) / 2));
    padding-block: 40px 64px;
    transition: background .5s ease;
  }
  h1,h2,h3{ font-family:'Fraunces', Georgia, serif; text-wrap:balance; margin:0; }
  .mono{ font-family:'IBM Plex Mono', ui-monospace, monospace; }

  .frame{ max-width:760px; margin:0 auto; }

  /* ---------- header ---------- */
  .eyebrow{
    font-family:'Fraunces', serif; font-style:italic; font-weight:500;
    font-size:14px; letter-spacing:.02em; color:var(--wine);
    display:flex; align-items:center; gap:10px; margin-bottom:10px;
  }
  .eyebrow .dot{ width:7px;height:7px;border-radius:50%; background:var(--gold); flex:none; }
  .masthead{ margin-bottom:28px; }
  .masthead h1{ font-size:clamp(28px,5vw,40px); font-weight:600; line-height:1.08; }
  .masthead p{ margin:10px 0 0; color:var(--ink-soft); font-size:16px; max-width:52ch; line-height:1.55; }

  /* ---------- live swatch strip ---------- */
  .strip{
    display:flex; height:64px; border-radius:14px; overflow:hidden;
    border:1px solid var(--line); margin-bottom:28px;
    box-shadow: 0 10px 24px -16px var(--shadow);
  }
  .strip span{ flex:1; transition: background 1.1s cubic-bezier(.22,1,.36,1); }

  /* ---------- progress ---------- */
  .progress{ display:flex; align-items:center; gap:12px; margin-bottom:22px; }
  .progress .count{ font-size:12px; color:var(--ink-soft); letter-spacing:.06em; white-space:nowrap; }
  .pips{ display:flex; gap:6px; flex:1; }
  .pip{ height:4px; flex:1; border-radius:2px; background:var(--line); overflow:hidden; }
  .pip i{ display:block; height:100%; width:0%; background:var(--gold); transition:width .5s ease; }

  /* ---------- card ---------- */
  .card{
    background:var(--surface); border:1px solid var(--line); border-radius:20px;
    padding:32px; box-shadow: 0 20px 40px -28px var(--shadow);
  }
  .qtitle{ font-size:clamp(21px,3.4vw,26px); font-weight:600; margin-bottom:6px; }
  .qhint{ color:var(--ink-soft); font-size:14px; margin:0 0 22px; }

  .options{ display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
  .options.single{ grid-template-columns:1fr; }
  .opt{
    text-align:left; cursor:pointer; border-radius:14px; border:1px solid var(--line);
    background:var(--surface-2); padding:14px 16px; font:inherit; color:var(--ink);
    display:flex; align-items:center; gap:12px; transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease;
  }
  .opt:hover{ border-color:var(--gold); transform:translateY(-2px); box-shadow:0 10px 20px -16px var(--shadow); }
  .opt:focus-visible{ outline:2px solid var(--wine); outline-offset:2px; }
  .opt.picked{ border-color:var(--wine); background: color-mix(in srgb, var(--wine) 10%, var(--surface-2)); }
  .opt.subtle{ grid-column:1 / -1; background:transparent; border-style:dashed; opacity:.72; padding:10px 14px; justify-content:center; }
  .opt.subtle .label{ font-weight:400; font-size:13px; }
  .opt.subtle:hover{ opacity:1; }
  .opt.subtle.picked{ opacity:1; border-style:solid; }
  .opt .swatch{ width:30px;height:30px;border-radius:9px; flex:none; border:1px solid var(--line); }
  .opt .optimg{ width:44px; height:56px; object-fit:cover; border-radius:8px; flex:none; border:1px solid var(--line); }
  .seasonhero{ width:100%; max-width:320px; border-radius:16px; border:1px solid var(--line); display:block; margin:20px auto 0; box-shadow:0 16px 30px -22px var(--shadow); }
  .lookimg{ display:block; width:100%; aspect-ratio:2 / 3; object-fit:contain; border-radius:12px; border:1px solid var(--line); margin-bottom:12px; }
  .opt .label{ font-size:15px; line-height:1.3; font-weight:500; }
  .opt .sub{ display:block; font-size:12px; color:var(--ink-soft); font-weight:400; margin-top:2px; }

  .navrow{ display:flex; justify-content:space-between; align-items:center; margin-top:26px; gap:12px; }
  .btn{
    font:inherit; font-weight:600; font-size:15px; border-radius:999px; cursor:pointer;
    padding:12px 22px; border:1px solid transparent; transition: transform .15s ease, background .2s ease;
  }
  .btn:active{ transform:scale(.97); }
  .btn.primary{ background:var(--wine); color:#fff; }
  .btn.primary:disabled{ opacity:.4; cursor:not-allowed; }
  .btn.ghost{ background:transparent; color:var(--ink-soft); border-color:var(--line); }
  .btn.gold{ background:var(--gold); color:#241722; }

  /* ---------- intro ---------- */
  body:has(.intro-layout){ padding-inline:max(16px, calc((100vw - 1120px) / 2)); }
  .frame:has(.intro-layout){ max-width:1120px; }
  .intro-layout{ display:grid; grid-template-columns:minmax(0, 1.1fr) minmax(0, 1fr); gap:40px; align-items:center; }
  .intro-copy{ min-width:0; }
  .intro-photo{ display:block; width:100%; height:100%; min-height:560px; max-height:720px; object-fit:cover; border-radius:8px; }
  @media(max-width:820px){
    .intro-layout{ grid-template-columns:minmax(0, 1fr); gap:28px; }
    .intro-photo{ order:-1; height:380px; min-height:0; max-height:none; object-position:center 32%; }
  }
  .intro-swatches{ display:flex; gap:8px; margin:26px 0 30px; flex-wrap:wrap; }
  .intro-swatches div{ width:38px; height:38px; border-radius:10px; border:1px solid var(--line); }
  .facts{ display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-top:28px; }
  .facts .f{ border-top:1px solid var(--line); padding-top:10px; }
  .facts .f b{ display:block; font-family:'Fraunces',serif; font-size:22px; font-weight:600; }
  .facts .f span{ font-size:12.5px; color:var(--ink-soft); }

  /* ---------- result ---------- */
  .tag{
    position:relative; background:var(--surface); border:1px solid var(--line); border-radius:22px;
    padding:40px 32px 32px; box-shadow:0 24px 48px -30px var(--shadow); overflow:hidden;
  }
  .tag::before{
    content:""; position:absolute; top:18px; left:50%; transform:translateX(-50%);
    width:16px; height:16px; border-radius:50%; background:var(--paper); border:1px solid var(--line);
  }
  .tag .kicker{ text-align:center; font-family:'IBM Plex Mono',monospace; font-size:11.5px; letter-spacing:.12em; color:var(--ink-soft); text-transform:uppercase; margin-bottom:6px;}
  .tag h2{ text-align:center; font-size:clamp(30px,6vw,42px); font-weight:700; color:var(--wine); }
  .tag .desc{ text-align:center; color:var(--ink-soft); max-width:46ch; margin:10px auto 0; font-size:15.5px; line-height:1.55; }

  .chips{ display:flex; gap:14px; justify-content:center; margin:28px 0 6px; flex-wrap:wrap; }
  .chip{ text-align:center; width:92px; }
  .chip .sw{ width:92px; height:92px; border-radius:16px; border:1px solid var(--line); margin-bottom:8px; box-shadow:0 10px 18px -14px var(--shadow);}
  .chip .hex{ font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--ink-soft); }
  .chip .nm{ font-size:12.5px; font-weight:600; }
  .chip.starred .sw{ outline:2px solid var(--gold); outline-offset:2px; }
  .chip.accent .sw{ outline:2px dashed var(--wine); outline-offset:2px; }
  .chip .star{ font-family:'IBM Plex Mono',monospace; font-size:9.5px; letter-spacing:.04em; text-transform:uppercase; color:var(--gold); margin-bottom:4px; }
  .chip.accent .star{ color:var(--wine); }
  .block.astral{ background: color-mix(in srgb, var(--wine) 7%, var(--surface-2)); border-color: color-mix(in srgb, var(--wine) 30%, var(--line)); }
  .astral-meta{ margin:0 0 10px; font-size:12.5px; color:var(--ink-soft); text-transform:uppercase; letter-spacing:.04em; }

  .avoid{ display:flex; align-items:center; gap:10px; justify-content:center; margin-top:18px; font-size:13.5px; color:var(--ink-soft); }
  .avoid .sw{ width:20px;height:20px;border-radius:6px; border:1px solid var(--line); flex:none; }

  .block{ background:var(--surface-2); border:1px solid var(--line); border-radius:16px; padding:18px 20px; margin-top:18px; }
  .block h3{ font-size:15px; margin-bottom:6px; }
  .block p{ margin:0; font-size:14.5px; color:var(--ink-soft); line-height:1.55; }

  .cta{ margin-top:26px; border-top:1px dashed var(--line); padding-top:22px; text-align:center; }
  .cta p{ color:var(--ink-soft); font-size:14px; margin:0 0 14px; max-width:44ch; margin-inline:auto; }
  .cta-row{ display:flex; gap:10px; justify-content:center; flex-wrap:wrap; }

  .foot{ text-align:center; margin-top:26px; font-size:12.5px; color:var(--ink-soft); }
  .foot a{ color:var(--wine); }

  /* ---------- models / figures ---------- */
  .models{ margin-top:24px; }
  .models > h3{ text-align:center; font-size:15px; margin-bottom:4px; }
  .models > .sub{ text-align:center; font-size:13px; color:var(--ink-soft); margin:0 0 16px; }
  .figrow{ display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  .figcard{
    background:var(--surface-2); border:1px solid var(--line); border-radius:16px;
    padding:16px 14px 18px; text-align:center;
  }
  .figcard .figtag{ font-family:'IBM Plex Mono',monospace; font-size:10.5px; letter-spacing:.08em; text-transform:uppercase; color:var(--wine); margin:10px 0 4px; }
  .figcard .figtxt{ font-size:13px; color:var(--ink-soft); line-height:1.5; margin:0 0 10px; }
  .figlegend{ display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }
  .figlegend span{ display:inline-flex; align-items:center; gap:5px; font-size:11px; color:var(--ink-soft); }
  .figlegend i{ width:10px;height:10px;border-radius:3px; display:inline-block; border:1px solid var(--line); }

  [hidden]{ display:none !important; }

  @media (max-width:480px){
    .options{ grid-template-columns:1fr; }
    .facts{ grid-template-columns:1fr 1fr; }
    .chips{ gap:10px; }
    .chip{ width:78px; } .chip .sw{ width:78px; height:78px; }
    .figrow{ grid-template-columns:1fr; max-width:220px; margin-inline:auto; }
  }

```

## Clases compartidas existentes
Definiciones originales de composición, tipografía editorial, color de botones y elevación.

```css site-components
@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-body antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-heading font-medium tracking-tight;
  }
}

@layer utilities {
  .bg-zodiac-gold {
    background-color: hsl(var(--zodiac-gold));
  }

  .text-balance {
    text-wrap: balance;
  }
}

@layer components {
  /* Brand homepage only: existing palette and typography, membership unchanged. */
  .salamandra-hero { min-height: calc(100svh - 40px); }
  .salamandra-hero-photo { object-position: 68% center; }
  @media (min-width: 768px) {
    .salamandra-hero-photo { object-position: center; }
  }
  .showcase-serif {
    font-family: var(--font-editorial);
    letter-spacing: 0;
  }
  .showcase-mono {
    font-family: var(--font-mono);
    letter-spacing: 0;
  }
  .showcase-wine { color: hsl(var(--showcase-wine)); }
  .showcase-gold { color: hsl(var(--showcase-gold)); }
  .showcase-on-wine { color: hsl(var(--showcase-on-wine)); }
  .showcase-image { background: hsl(var(--showcase-photo)); }
  .showcase-lock-overlay { background: hsl(var(--background) / 0.5); }
  .showcase-invitation { background: hsl(var(--showcase-wine)); }
  .showcase-button {
    background: hsl(var(--showcase-gold));
    color: hsl(var(--showcase-on-gold));
  }
  .showcase-button:hover { background: hsl(var(--showcase-gold) / 0.9); }

  .section-padding {
    @apply px-6 py-16 md:px-12 md:py-24 lg:px-24 lg:py-32;
  }

  .container-narrow {
    @apply max-w-5xl mx-auto;
  }

  .elegant-shadow {
    box-shadow: var(--shadow-elegant);
  }

  .hover-lift {
    @apply transition-all duration-500 ease-out;
  }

  .hover-lift:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lift);
  }
}

```
