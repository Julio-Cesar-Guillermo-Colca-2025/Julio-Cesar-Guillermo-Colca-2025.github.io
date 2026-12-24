/* ==========================================
   ===== VARIABLES Y GLOBALES =====
   ========================================== */
:root {
  --primary: #1E3A8A;
  --primary-light: #2A6DFF;
  --dark: #0A1628;
  --dark-light: #1E2A3A;
  --light: #F4F9FF;
  --gray: #4A627A;
  --border: #E0E7F0;
  --white: #ffffff;
  --transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Inter', sans-serif;
  background-color: var(--light);
  color: var(--dark-light);
  font-size: 1.1rem;
  line-height: 1.6;
  overflow-x: hidden;
}

h1, h2, h3, h4, h5, h6 { font-family: 'Montserrat', sans-serif; font-weight: 800; color: var(--primary); }
a { text-decoration: none; transition: var(--transition); }
.container { width: 90%; max-width: 1300px; margin: 0 auto; padding: 0 15px; }
section { padding: 80px 0; }

.section-title { font-size: 2.8rem; text-align: center; margin-bottom: 15px; }
.section-sub { font-size: 1.2rem; color: var(--gray); text-align: center; margin-bottom: 50px; }

/* ==========================================
   ===== PRELOADER =====
   ========================================== */
#preloader {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: var(--dark); z-index: 99999;
  display: flex; align-items: center; justify-content: center; flex-direction: column;
  transition: opacity 0.5s ease;
}
.loader img { width: 120px; animation: pulse 1.5s infinite; }
.loader-text { color: var(--primary-light); font-weight: bold; margin-top: 10px; letter-spacing: 3px; }
@keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }

/* ==========================================
   ===== MOUSE FOLLOWER =====
   ========================================== */
#mouseFollower {
  position: fixed; width: 12px; height: 12px; background: var(--primary-light);
  border-radius: 50%; pointer-events: none; z-index: 99998;
  transform: translate(-50%, -50%); transition: width 0.2s, height 0.2s, background 0.2s;
  box-shadow: 0 0 10px rgba(42,109,255,0.8);
}
#mouseFollower.hover {
  width: 40px; height: 40px; background: rgba(42, 109, 255, 0.2); border: 2px solid var(--primary-light);
}

/* ==========================================
   ===== BOTONES =====
   ========================================== */
.btn {
  display: inline-flex; align-items: center; gap: 10px; padding: 14px 32px;
  border-radius: 50px; font-weight: 600; font-size: 1.05rem; cursor: pointer; border: none; transition: var(--transition);
}
.btn-primary { background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: var(--white); box-shadow: 0 4px 15px rgba(42, 109, 255, 0.2); }
.btn-primary:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(42, 109, 255, 0.35); color: white; }
.btn-outline { background: transparent; border: 2px solid var(--primary); color: var(--primary); }
.btn-outline:hover { background: var(--primary); color: white; }

/* ==========================================
   ===== TOPBAR & HEADER =====
   ========================================== */
.topbar { background: linear-gradient(90deg, #071326 0%, var(--primary) 48%, var(--primary-light) 100%); color: white; padding: 8px 0; font-size: 13px; }
.topbar .container { display: flex; justify-content: center; flex-wrap: wrap; gap: 25px; }
.topbar a, .topbar span { color: white; display: inline-flex; align-items: center; gap: 8px; }

.main-header {
  background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(12px); box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  position: sticky; top: 0; z-index: 9999;
}
.nav-container { display: flex; justify-content: space-between; align-items: center; min-height: 80px; }
.logo img { height: 60px; width: auto; transition: var(--transition); }
.logo img:hover { transform: scale(1.03); }

/* Menú */
.nav-menu ul { display: flex; list-style: none; gap: 2rem; margin: 0; padding: 0; }
.nav-menu > ul > li { position: relative; }
.nav-menu a { color: var(--dark-light); font-weight: 600; font-size: 1rem; padding: 25px 0; display: block; position: relative; }
.nav-menu a:hover { color: var(--primary-light); }

/* Submenú */
.sub-menu {
  position: absolute; top: 100%; left: 0; background: var(--white); min-width: 240px;
  border-radius: 0 0 12px 12px; box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
  opacity: 0; visibility: hidden; transform: translateY(15px); transition: var(--transition);
  padding: 10px 0; z-index: 100; display: flex !important; flex-direction: column !important; gap: 0 !important; 
}
.menu-item-has-children:hover .sub-menu { opacity: 1; visibility: visible; transform: translateY(0); }
.sub-menu li { width: 100%; display: block; }
.sub-menu a { display: block; padding: 12px 24px; font-size: 0.95rem; font-weight: 500; border-bottom: 1px solid #f0f4f8; transition: all 0.2s; color: var(--dark-light); }
.sub-menu li:last-child a { border-bottom: none; }
.sub-menu a:hover { background: #F0F5FF; color: var(--primary-light); padding-left: 30px; }

.mobile-toggle { display: none; font-size: 28px; cursor: pointer; color: var(--primary); }

/* ==========================================
   ===== HERO SECTION (PÁGINA DE INICIO) =====
   ========================================== */
.hero { position: relative; height: 100vh; min-height: 600px; display: flex; align-items: center; justify-content: center; overflow: hidden; background: #000; }
.hero-video { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; opacity: 1; }
.hero-overlay { display: none}
.hero-content { position: relative; z-index: 2; text-align: center; color: white; max-width: 900px; padding: 0 20px; }
.hero-content h1 { font-size: 4rem; color: white; margin-bottom: 15px; text-shadow: 0 2px 10px rgba(0,0,0,0.9); 0 0 30px rgba(0, 0, 0, 0.5); }
.hero-content p { font-size: 1.5rem; color: #ffffff; margin-bottom: 30px; text-shadow: 0 2px 8px rgba(0, 0, 0, 0.9), 0 0 20px rgba(0, 0, 0, 0.5); }
.hero-buttons { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }
.hero-buttons .btn-outline { border-color: white; color: white; }
.hero-buttons .btn-outline:hover { background: white; color: var(--primary); }

/* Tagline del Hero */
.hero-tagline { 
  position: absolute; bottom: 600px; right: 110px; padding: 25px 45px; 
  background: rgba(0, 0, 0, 0.85); border-left: 5px solid var(--primary-light); 
  border-radius: 15px; z-index: 3; display: flex; flex-direction: column; 
  gap: 5px; text-decoration: none; transition: var(--transition);
}
.hero-tagline:hover { transform: translateY(-5px); background: rgba(0,0,0,0.95); }
.tagline-main { color: white; font-size: 1.4rem; font-weight: 800; letter-spacing: 1px; }
.tagline-sub { color: var(--primary-light); font-size: 1.1rem; font-weight: 600; }
.tagline-extra { color: #ccc; font-size: 0.9rem; margin-top: 5px; }

/* ==========================================
   ===== SECCIONES DEL INICIO =====
   ========================================== */
/* Laboratorios Destacados (Grilla de iconos) */
.laboratorios-destacados { padding: 80px 0; background: white; }
.lab-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 30px; margin-top: 40px; }
.lab-item { background: var(--light); padding: 30px 20px; border-radius: 20px; text-align: center; box-shadow: 0 8px 25px rgba(0,0,0,0.05); transition: var(--transition); }
.lab-item:hover { transform: translateY(-10px); box-shadow: 0 15px 35px rgba(42, 109, 255, 0.15); }
.lab-item i { font-size: 3rem; color: var(--primary-light); margin-bottom: 15px; }
.lab-item h4 { font-size: 1.2rem; color: var(--primary); margin-bottom: 10px; }
.lab-item p { font-size: 0.9rem; color: var(--gray); }

/* Servicios Detallados (Tarjetas horizontales) */
.servicios-detallados { padding: 80px 0; background: #f8faff; }
.servicio-card { display: grid; grid-template-columns: 80px 1fr 300px; gap: 30px; background: white; border-radius: 24px; padding: 30px; margin-bottom: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); align-items: center; transition: var(--transition); }
.servicio-card:hover { transform: translateY(-5px); box-shadow: 0 15px 40px rgba(0,0,0,0.1); }
.servicio-icono { font-size: 3rem; color: var(--primary-light); text-align: center; }
.servicio-contenido h3 { font-size: 1.6rem; margin-bottom: 10px; color: var(--primary); }
.servicio-contenido p { color: var(--gray); }
.servicio-subitems { display: flex; flex-wrap: wrap; gap: 10px; margin: 15px 0; }
.servicio-subitems span { background: var(--light); padding: 6px 15px; border-radius: 20px; font-size: 0.9rem; font-weight: 600; color: var(--primary); border: 1px solid rgba(42,109,255,0.1); }
.servicio-imagen img { width: 100%; height: 200px; object-fit: cover; border-radius: 16px; }

/* ==========================================
   ===== CABECERAS Y MARCA DE AGUA (PÁGINAS INTERNAS) =====
   ========================================== */
.page-header { position: relative; color: white; width: 100%; padding: 120px 0; min-height: 400px; text-align: center; display: flex; flex-direction: column; justify-content: center; }
.page-header h1 { font-size: 4rem; color: white; text-shadow: 0 4px 15px rgba(0,0,0,0.8); margin-bottom: 10px; }
.page-header p { font-size: 1.8rem; color: #D0E2FF; text-shadow: 0 2px 10px rgba(0,0,0,0.8); }

.page-content { position: relative; z-index: 2; padding: 60px 0; }
.content-card { background: rgba(255, 255, 255, 0.95); border-radius: 20px; padding: 45px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); margin-bottom: 40px; }
.content-card p { line-height: 1.7; margin-bottom: 1.2rem; color: var(--gray); }

.brand-watermark { position: relative; overflow: hidden; background-color: transparent; z-index: 1; }
.brand-watermark::before {
  content: ""; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 500px; height: 500px; background: url('/geotecnia/img/logo-simbolo.png') no-repeat center center;
  background-size: contain; opacity: 0.04; pointer-events: none; z-index: -1; 
}
.brand-watermark .container { position: relative; z-index: 1; }

/* ==========================================
   ===== TARJETAS: STAFF, PROYECTOS, GALERÍA =====
   ========================================== */
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 40px; }

/* Staff */
.staff-card { background: white; border-radius: 20px; padding: 35px 20px; text-align: center; box-shadow: 0 8px 25px rgba(0,0,0,0.06); transition: var(--transition); }
.staff-card:hover { transform: translateY(-8px); box-shadow: 0 15px 35px rgba(0,0,0,0.1); }
.staff-card img { width: 180px; height: 180px; border-radius: 50%; object-fit: cover; margin-bottom: 20px; border: 4px solid var(--light); }
.staff-card h4 { font-size: 1.3rem; margin-bottom: 5px; }
.staff-card p { font-size: 1rem; color: var(--primary-light); font-weight: 600; }

/* Proyectos / Galería */
.proyecto-card, .galeria-item { background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.08); transition: var(--transition); }
.proyecto-card:hover, .galeria-item:hover { transform: translateY(-8px); }
.proyecto-card img, 
.galeria-item img { 
  width: 100%; 
  height: 260px; 
  object-fit: contain;
  background-color: #fcfdff; 
  padding: 10px;
  display: block; 
  transition: var(--transition); 
}
.proyecto-card:hover img { transform: scale(1.05); }
.proyecto-info, .galeria-info { padding: 25px; }
.proyecto-info h3 { font-size: 1.3rem; margin-bottom: 10px; }
.proyecto-info p { font-size: 1rem; color: var(--gray); }

/* ==========================================
   ===== CARRUSEL CLIENTES =====
   ========================================== */
.clientes-slider { overflow: hidden; width: 100%; margin-top: 40px; padding: 20px 0; }
.clientes-track { display: flex; gap: 40px; animation: scrollClientes 30s linear infinite; width: max-content; }
.clientes-track:hover { animation-play-state: paused; }
.cliente-item { flex: 0 0 auto; width: 200px; background: white; padding: 25px; border-radius: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,0.06); transition: var(--transition); }
.cliente-item:hover { transform: scale(1.1); box-shadow: 0 15px 30px rgba(0,0,0,0.15); }
.cliente-item img { width: 100%; height: 100px; object-fit: contain; }
@keyframes scrollClientes { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* ==========================================
   ===== FOOTER =====
   ========================================== */
.footer { background: var(--dark); color: #B0C4DE; padding: 80px 0 20px; margin-top: 60px; }
.footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; }
.footer h4 { color: white; margin-bottom: 25px; font-size: 1.3rem; }
.footer ul { list-style: none; }
.footer li { margin-bottom: 12px; display: flex; gap: 10px; align-items: flex-start; }
.footer a { color: #B0C4DE; transition: var(--transition); }
.footer a:hover { color: white; padding-left: 5px; }
.footer-logo { height: 70px; margin-bottom: 20px; filter: brightness(0) invert(1); }
.sliding-text { overflow: hidden; white-space: nowrap; margin: 40px 0 20px; background: var(--dark-light); padding: 15px 0; color: white; font-size: 1rem; letter-spacing: 2px; }
.sliding-text p { display: inline-block; animation: slide 25s linear infinite; }
@keyframes slide { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
.footer-bottom { text-align: center; margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; }
.whatsapp-float { position: fixed; bottom: 30px; right: 30px; background: #25D366; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.3); z-index: 100; transition: var(--transition); }
.whatsapp-float:hover { transform: scale(1.1); background: #128C7E; }

/* ==========================================
   ===== RESPONSIVE =====
   ========================================== */
@media (max-width: 1024px) {
  .nav-menu {
    position: fixed; top: 0; right: -100%; width: 75%; height: 100vh; background: white;
    flex-direction: column; padding: 100px 30px; transition: 0.4s ease; z-index: 1001;
    box-shadow: -10px 0 30px rgba(0,0,0,0.1); overflow-y: auto;
  }
  .nav-menu.active { right: 0; }
  .nav-menu ul { flex-direction: column; gap: 0; }
  .nav-menu a { padding: 15px 0; border-bottom: 1px solid #eee; }
  .sub-menu { position: static; box-shadow: none; opacity: 1; visibility: visible; transform: none; padding-left: 20px; display: none !important; }
  .menu-item-has-children.active .sub-menu { display: flex !important; }
  .mobile-toggle { display: block; z-index: 1002; position: relative; }
  .page-header h1 { font-size: 2.8rem; }
  .page-header p { font-size: 1.4rem; }
  .servicio-card { grid-template-columns: 1fr; text-align: center; }
  .servicio-imagen img { height: auto; }
}
@media (max-width: 768px) {
  .hero-tagline { bottom: 10px; right: 10px; padding: 15px; }
  .tagline-main { font-size: 1rem; }
  .hero-content h1 { font-size: 2.5rem; }
}
/* ==========================================
   ===== LÍNEA DE TIEMPO (HISTORIA) =====
   ========================================== */
.timeline {
  position: relative;
  max-width: 900px;
  margin: 60px auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 100%;
  background: var(--border);
  border-radius: 10px;
}

.timeline-item {
  margin: 60px 0;
  display: flex;
  align-items: center;
  gap: 40px;
  position: relative;
}

.timeline-item:nth-child(even) {
  flex-direction: row-reverse;
}

.year {
  background: var(--primary);
  color: var(--white);
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 700;
  flex-shrink: 0;
  box-shadow: 0 10px 25px rgba(30, 58, 138, 0.2);
  z-index: 2;
}

.timeline-content {
  background: var(--white);
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.05);
  flex: 1;
  position: relative;
}

/* Responsivo para la línea de tiempo en móviles */
@media (max-width: 768px) {
  .timeline::before { left: 40px; }
  .timeline-item, .timeline-item:nth-child(even) {
    flex-direction: column;
    align-items: flex-start;
    padding-left: 80px;
    gap: 20px;
  }
  .year {
    position: absolute;
    left: 0;
    top: 0;
    width: 80px;
    height: 80px;
    font-size: 1.1rem;
  }
}
/* Corrección de alineación para Contacto */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr; /* Divide en 2 columnas */
  gap: 40px;
  margin-top: 40px;
}

.contact-info, .contact-form {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.contact-form h3, .contact-info h3 {
  margin-bottom: 25px;
  color: var(--primary);
}

.contact-form input, .contact-form textarea {
  width: 100%;
  padding: 15px;
  margin-bottom: 20px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-family: inherit;
  font-size: 1rem;
}

.contact-form textarea { resize: vertical; }

.contact-info ul { list-style: none; }
.contact-info li { margin-bottom: 15px; display: flex; align-items: center; gap: 15px; color: var(--gray); }
.contact-info i { color: var(--primary-light); width: 25px; }

/* Responsive para celular */
@media (max-width: 768px) {
  .contact-grid { grid-template-columns: 1fr; }
}
:root {
  --primary: #1E3A8A; --primary-light: #2A6DFF; --dark: #0A1628;
  --light: #F4F9FF; --white: #ffffff; --gray: #4A627A; --border: #E0E7F0;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; background-color: var(--light); color: var(--dark-light); line-height: 1.6; }

/* Preloader corregido */
#preloader { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: var(--dark); z-index: 99999; display: flex; align-items: center; justify-content: center; }
.loader img { width: 100px; animation: pulse 1.5s infinite; }
@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }

/* Header y Menú corregido */
.main-header { background: white; position: sticky; top: 0; z-index: 9999; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
.nav-container { display: flex; justify-content: space-between; align-items: center; padding: 15px 5%; }
.nav-menu ul { display: flex; list-style: none; gap: 20px; }
.sub-menu { display: none; position: absolute; background: white; padding: 10px; box-shadow: 0 5px 10px rgba(0,0,0,0.1); }
.nav-menu li:hover .sub-menu { display: block; }

/* Secciones */
.page-header { padding: 80px 5%; background-size: cover; color: white; text-align: center; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding: 50px 5%; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; padding: 50px 5%; }

/* Clases de elementos */
.proyecto-card, .staff-card, .galeria-item { background: white; padding: 20px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
.proyecto-card img, .galeria-item img { width: 100%; border-radius: 10px; }
.service-card, .servicio-card, .proyecto-card {
  position: relative;
  overflow: hidden;
}

/* Efecto de brillo que sigue el puntero (Simulado con hover avanzado) */
.servicio-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(42,109,255,0.08), transparent 40%);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}

.servicio-card:hover::before {
  opacity: 1;
}
/* Transición elástica suave para botones y elementos interactivos */
.btn, .nav-menu a, .cliente-item, .lab-item {
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
}

.btn-primary:hover {
  transform: translateY(-4px) scale(1.02);
}

.service-card, .servicio-card, .proyecto-card {
  position: relative;
  overflow: hidden;
}

.footer-contact-list {
  list-style: none;
  padding: 0;
}
.footer-contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
  color: #B0C4DE;
  font-size: 0.95rem;
}
.footer-contact-list li i {
  color: var(--primary-light);
  margin-top: 4px;
}

.ensayos-table-modern {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(30, 58, 138, 0.08);
  border: 1px solid var(--border);
}
.ensayos-table-modern table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
.ensayos-table-modern th {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: white;
  padding: 18px 24px;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0.5px;
}
.ensayos-table-modern td {
  padding: 16px 24px;
  border-bottom: 1px solid var(--border);
  color: var(--dark-light);
  font-size: 1.05rem;
}
.ensayos-table-modern tbody tr {
  transition: all 0.2s ease;
}
.ensayos-table-modern tbody tr:hover {
  background-color: #F0F5FF;
}
.badge-code {
  background: #E0E7F0;
  color: var(--primary);
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.9rem;
}
.btn-whatsapp-inline {
  background: #25D366 !important;
  color: white !important;
  padding: 10px 24px !important;
  border-radius: 50px !important;
  font-weight: 700 !important;
  text-decoration: none !important;
  display: inline-block !important;
  transition: var(--transition) !important;
}
.btn-whatsapp-inline:hover {
  background: #128C7E !important;
  transform: scale(1.03);
}

/* ===== REDES SOCIALES ESTILIZADAS ===== */
.social-icons {
  display: flex;
  gap: 15px;
  justify-content: center;
  align-items: center;
}

.social-icons a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  background: #E9EEF5;
  border-radius: 50%;
  font-size: 22px; /* Iconos grandes y visibles */
  color: var(--primary);
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

.social-icons a:hover {
  transform: translateY(-5px) scale(1.1);
  background: var(--primary);
  color: white;
  box-shadow: 0 8px 20px rgba(30, 58, 138, 0.3);
}
.scroll-top-float {
  position: fixed;
  bottom: 90px; /* Ubicado encima del botón de WhatsApp */
  right: 30px;
  background: var(--primary);
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  text-decoration: none;
}
.scroll-top-float.show {
  opacity: 1;
  visibility: visible;
}
.scroll-top-float:hover {
  background: var(--primary-light);
  transform: scale(1.1);
}
a.option-card {
  text-decoration: none;
  color: inherit;
  display: block;
}

/* ===== ESTILO DE PROYECTOS 2026 ===== */
.proyectos-modern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 40px;
  margin-top: 30px;
}

.proyecto-card-2026 {
  background: #ffffff;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 35px rgba(10, 22, 40, 0.06);
  border: 1px solid rgba(42, 109, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: flex;
  flex-direction: column;
}

.proyecto-card-2026:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 45px rgba(42, 109, 255, 0.15);
  border-color: #2A6DFF;
}

.proyecto-card-2026 .img-wrapper {
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.proyecto-card-2026 .img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.5s ease;
}

.proyecto-card-2026:hover .img-wrapper img {
  transform: scale(1.08);
}

.proyecto-info-2026 {
  padding: 35px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.proyecto-info-2026 h3 {
  font-size: 1.25rem;
  color: #0A1628;
  margin-bottom: 15px;
  line-height: 1.4;
  text-transform: uppercase;
}

.meta-info {
  list-style: none;
  padding: 0;
  margin-bottom: 25px;
  border-bottom: 1px solid #edf2f7;
  padding-bottom: 20px;
}

.meta-info li {
  font-size: 0.95rem;
  color: #4A627A;
  margin-bottom: 8px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.meta-info li i {
  color: #2A6DFF;
  margin-top: 4px;
}

.ensayos-container h4 {
  font-size: 0.9rem;
  color: #1E3A8A;
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.tags-ensayos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tags-ensayos span {
  background: #F0F5FF;
  color: #1E3A8A;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid rgba(42, 109, 255, 0.15);
  line-height: 1.4;
}

@media (max-width: 768px) {
  .proyectos-modern-grid {
    grid-template-columns: 1fr;
  }
  .proyecto-info-2026 {
    padding: 25px;
  }
}
.machine-info p {
      color: #1A202C; /* Tono carbón natural, muy nítido y sin efecto pálido */
      font-size: 1.05rem; /* El tamaño un punto más grande que pediste */
      line-height: 1.6;
      font-weight: 500; /* Le da un ligero grosor para que no se pierda el texto */
    }
    .swiper-slide {
      background: #ffffff;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(10, 22, 40, 0.05);
      border: 1px solid rgba(42, 109, 255, 0.1);
      display: flex;
      flex-direction: column;
      height: auto;
      transition: all 0.4s ease;
      opacity: 1 !important; /* <--- Esto corrige el efecto lavado de las imágenes y textos */
    }
    /* =========================================================
   CORRECCIONES GLOBALES DE RESPONSIVIDAD (MÓVILES Y TABLETS)
   Aplica para todas las páginas internas de ZEMCO
   ========================================================= */

/* 1. Ajuste automático para todas las grillas (Proyectos, Servicios, Galería) */
.proyectos-modern-grid,
.lab-grid,
.galeria-grid,
.grid-3 {
  display: grid;
  /* Cambiamos los anchos fijos por un valor dinámico. 
     Nunca será más ancho que la pantalla (100%) pero intentará ocupar 280px como mínimo */
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 25px;
}

/* 2. Reglas generales para Tablets y Móviles estándar (Pantallas menores a 768px) */
@media (max-width: 768px) {
  /* Dar un poco de respiro a los lados en pantallas chicas */
  .container {
    padding: 0 15px;
  }
  
  /* Ajustar tamaños de fuente en títulos para que no se desborden */
  .page-header h1,
  .hero-content h1 {
    font-size: 2.2rem !important;
    line-height: 1.2;
  }
  
  .section-title {
    font-size: 1.8rem;
  }

  /* Ajustar el cuadro de operaciones avanzadas del Hero (si lo tienes flotante) */
  .hero-tagline {
    position: relative;
    width: 100%;
    margin-top: 20px;
    right: 0;
    bottom: 0;
  }

  /* Reducir el padding de las tarjetas de proyectos para ganar espacio */
  .proyecto-info-2026 {
    padding: 20px;
  }

  /* Ajustar las etiquetas de los ensayos para que no se amontonen */
  .tags-ensayos span {
    font-size: 0.75rem;
    padding: 6px 10px;
  }
}

/* 3. Reglas extremas para celulares muy pequeños (iPhone SE - Menores a 400px) */
@media (max-width: 400px) {
  /* Apilar los datos de contacto del menú superior */
  .topbar .container {
    flex-direction: column;
    text-align: center;
    gap: 8px;
    padding: 10px 5px;
  }
  
  .meta-info li {
    font-size: 0.85rem;
  }
  
  /* Hacer que los botones ocupen todo el ancho de la pantalla para que sea fácil tocarlos con el dedo */
  .btn, .btn-primary, .btn-selector {
    padding: 0.8rem 1rem;
    font-size: 0.9rem;
    width: 100%;
    text-align: center;
    display: flex;
    justify-content: center;
  }
}