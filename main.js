/* 
  ===========================================
  PHYSIOID Physical Therapy & Wellness
  Global Styles & CSS Variables
  ===========================================
*/

@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

:root {
    /* Brand Colors */
    --clr-blue: #005A9C; /* Medical Blue */
    --clr-blue-dark: #004275;
    --clr-blue-light: #e6f0fa;
    --clr-black: #0F172A; /* Slate 900 */
    --clr-green: #10B981; /* Emerald/Accent Green */
    --clr-green-hover: #059669;
    --clr-slate: #64748B; /* Slate 500 */
    --clr-slate-light: #e2e8f0;
    --clr-bg-light: #F8FAFC; /* Slate 50 */
    --clr-white: #FFFFFF;

    /* Typography */
    --font-primary: 'Outfit', sans-serif;
    
    /* Layout */
    --container-max-width: 1200px;
    --section-pad: 80px 0;
    
    /* Effects */
    --transition-fast: all 0.2s ease;
    --transition-normal: all 0.3s ease;
    --shadow-sm: 0 1px 3px rgba(0,0,0,0.1);
    --shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
    --shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05);
    --border-radius-sm: 4px;
    --border-radius-md: 8px;
    --border-radius-lg: 16px;
}

/* ===========================================
   CSS Reset & Base
   =========================================== */
*, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 16px; /* Base 16px */
}

body {
    font-family: var(--font-primary);
    color: var(--clr-slate);
    background-color: var(--clr-white);
    line-height: 1.6;
    overflow-x: hidden;
}

h1, h2, h3, h4, h5, h6 {
    color: var(--clr-black);
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 1rem;
}

h1 { font-size: 3.5rem; }
h2 { font-size: 2.5rem; }
h3 { font-size: 1.5rem; }

p {
    margin-bottom: 1rem;
}

a {
    text-decoration: none;
    color: var(--clr-blue);
    transition: var(--transition-fast);
}

a:hover {
    color: var(--clr-blue-dark);
}

ul {
    list-style: none;
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

/* Utility Classes */
.container {
    max-width: var(--container-max-width);
    margin: 0 auto;
    padding: 0 20px;
}

.text-center { text-align: center; }
.text-white { color: var(--clr-white) !important; }
.text-green { color: var(--clr-green) !important; }
.bg-light { background-color: var(--clr-bg-light); }
.mt-4 { margin-top: 2rem; }
.mt-2 { margin-top: 1rem; }

.section-padding {
    padding: var(--section-pad);
}

.highlight {
    color: var(--clr-blue);
    position: relative;
    display: inline-block;
}

/* Grids */
.grid {
    display: grid;
    gap: 30px;
}
.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }
.grid-4 { grid-template-columns: repeat(4, 1fr); }

.main-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
}
.alignments-center {
    align-items: center;
}

/* Buttons */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 24px;
    border-radius: var(--border-radius-sm);
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition-normal);
    border: 2px solid transparent;
    gap: 8px;
}

.btn-lg {
    padding: 16px 32px;
    font-size: 1.1rem;
}

.btn-primary {
    background-color: var(--clr-blue);
    color: var(--clr-white);
}

.btn-primary:hover {
    background-color: var(--clr-blue-dark);
    color: var(--clr-white);
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
}

.btn-outline {
    background-color: transparent;
    border-color: var(--clr-blue);
    color: var(--clr-blue);
}

.btn-outline:hover {
    background-color: var(--clr-blue);
    color: var(--clr-white);
}

.btn-outline.btn-white {
    border-color: var(--clr-white);
    color: var(--clr-white);
}

.btn-outline.btn-white:hover {
    background-color: var(--clr-white);
    color: var(--clr-blue);
}

/* Badges */
.badge {
    display: inline-block;
    padding: 6px 12px;
    background: var(--clr-blue-light);
    color: var(--clr-blue);
    border-radius: 50px;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.badge-green {
    background: rgba(16, 185, 129, 0.1);
    color: var(--clr-green);
}

/* ===========================================
   Header & Navigation
   =========================================== */
.header {
    background: var(--clr-white);
    box-shadow: var(--shadow-sm);
    position: sticky;
    top: 0;
    z-index: 1000;
}

.layout-navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 90px;
}

.logo {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 1.8rem;
    font-weight: 800;
    letter-spacing: -1px;
}

.logo-icon {
    font-size: 2.2rem;
    color: var(--clr-blue);
}

.logo-medical {
    color: var(--clr-black);
}

.logo-wellness {
    color: var(--clr-green);
}

.nav-list {
    display: flex;
    gap: 24px;
}

.nav-link {
    color: var(--clr-black);
    font-weight: 500;
    font-size: 1rem;
    position: relative;
}

.nav-link.active, .nav-link:hover {
    color: var(--clr-blue);
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0%;
    height: 2px;
    background-color: var(--clr-blue);
    transition: var(--transition-normal);
}

.nav-link:hover::after, .nav-link.active::after {
    width: 100%;
}

.nav-actions {
    display: flex;
    align-items: center;
    gap: 16px;
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    color: var(--clr-black);
    cursor: pointer;
}

/* ===========================================
   Hero Section
   =========================================== */
.hero {
    position: relative;
    padding: 140px 0 160px;
    background: linear-gradient(135deg, var(--clr-blue-light) 0%, #ffffff 100%);
    overflow: hidden;
}

.hero-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: radial-gradient(circle at right center, rgba(16, 185, 129, 0.05) 0%, transparent 50%);
    pointer-events: none;
}

.hero-content {
    position: relative;
    z-index: 2;
    max-width: 800px;
    text-align: center;
    margin: 0 auto;
}

.hero p {
    font-size: 1.25rem;
    color: var(--clr-slate);
    margin: 20px 0 35px;
    padding: 0 40px;
}

.hero-buttons {
    display: flex;
    gap: 16px;
    justify-content: center;
}

.custom-shape-divider-bottom {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    overflow: hidden;
    line-height: 0;
    transform: rotate(180deg);
}

.custom-shape-divider-bottom svg {
    position: relative;
    display: block;
    width: calc(100% + 1.3px);
    height: 60px;
}

.custom-shape-divider-bottom .shape-fill {
    fill: #FFFFFF;
}

/* ===========================================
   Expertise Section
   =========================================== */
.section-title {
    margin-bottom: 50px;
}

.section-title h2 {
    font-size: 2.25rem;
    position: relative;
    display: inline-block;
    padding-bottom: 12px;
}

.section-title h2::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background-color: var(--clr-green);
    border-radius: 2px;
}

.expertise-card {
    background: var(--clr-white);
    padding: 40px 30px;
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-sm);
    text-align: center;
    border: 1px solid var(--clr-slate-light);
    transition: var(--transition-normal);
}

.expertise-card:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-lg);
    border-color: var(--clr-blue-light);
}

.card-icon {
    width: 70px;
    height: 70px;
    background: var(--clr-blue-light);
    color: var(--clr-blue);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    margin: 0 auto 20px;
    transition: var(--transition-normal);
}

.expertise-card:hover .card-icon {
    background: var(--clr-blue);
    color: var(--clr-white);
}

.expertise-card h3 {
    margin-bottom: 15px;
}

/* ===========================================
   Why Choose Us Section
   =========================================== */
.why-us h2 {
    font-size: 2.25rem;
    margin-bottom: 20px;
}

.feature-list {
    margin-top: 30px;
}

.feature-list li {
    display: flex;
    gap: 15px;
    margin-bottom: 25px;
}

.feature-list i {
    font-size: 1.5rem;
    margin-top: 5px;
}

.feature-list strong {
    color: var(--clr-black);
    display: block;
    font-size: 1.125rem;
    margin-bottom: 5px;
}

.image-wrapper {
    position: relative;
    width: 100%;
    height: 500px;
    border-radius: var(--border-radius-lg);
    background: var(--clr-slate-light);
    overflow: hidden;
}

.img-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(45deg, var(--clr-blue) 0%, var(--clr-blue-dark) 100%);
    color: white;
    font-size: 1.2rem;
    font-weight: 500;
}

.experience-badge {
    position: absolute;
    bottom: 30px;
    left: -30px;
    background: var(--clr-white);
    padding: 20px 30px;
    border-radius: var(--border-radius-md);
    box-shadow: var(--shadow-lg);
    display: flex;
    align-items: center;
    gap: 15px;
}

.exp-number {
    font-size: 3rem;
    font-weight: 800;
    color: var(--clr-green);
    line-height: 1;
}

.exp-text {
    font-weight: 600;
    color: var(--clr-black);
    line-height: 1.2;
}

/* ===========================================
   CTA Section
   =========================================== */
.cta-section {
    padding: 100px 0;
    background: linear-gradient(135deg, var(--clr-blue) 0%, var(--clr-blue-dark) 100%);
    color: var(--clr-white);
    position: relative;
}

.cta-section h2 {
    color: var(--clr-white);
}

.cta-section p {
    font-size: 1.25rem;
    opacity: 0.9;
}

.cta-actions {
    display: flex;
    justify-content: center;
    gap: 16px;
}

.cta-section .btn-primary {
    background: var(--clr-green);
    color: var(--clr-white);
}

.cta-section .btn-primary:hover {
    background: var(--clr-green-hover);
}

/* ===========================================
   Footer
   =========================================== */
.footer {
    background-color: var(--clr-black);
    color: var(--clr-slate-light);
    padding-top: 80px;
}

.footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 40px;
    margin-bottom: 60px;
}

.footer h3 {
    color: var(--clr-white);
    font-size: 1.25rem;
    margin-bottom: 25px;
}

.footer-logo {
    margin-bottom: 20px;
    display: inline-flex;
}

.footer-desc {
    margin-bottom: 25px;
    opacity: 0.8;
}

.social-links {
    display: flex;
    gap: 15px;
}

.social-links a {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255,255,255,0.1);
    color: var(--clr-white);
    border-radius: 50%;
    transition: var(--transition-normal);
}

.social-links a:hover {
    background: var(--clr-green);
    transform: translateY(-3px);
}

.footer-links li {
    margin-bottom: 12px;
}

.footer-links a {
    color: var(--clr-slate-light);
    opacity: 0.8;
    position: relative;
    padding-left: 15px;
}

.footer-links a::before {
    content: '\f105';
    font-family: 'FontAwesome';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    color: var(--clr-green);
}

.footer-links a:hover {
    color: var(--clr-white);
    opacity: 1;
    padding-left: 20px;
}

.footer-contact li {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    align-items: flex-start;
}

.footer-contact i {
    color: var(--clr-green);
    margin-top: 5px;
}

.footer-contact a {
    color: var(--clr-slate-light);
}

.footer-contact a:hover {
    color: var(--clr-white);
}

.opening-hours li {
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
}

.opening-hours li:last-child {
    border-bottom: none;
}

.footer-bottom {
    background: rgba(0,0,0,0.2);
    padding: 24px 0;
    text-align: center;
}

.footer-bottom p {
    margin: 0;
    font-size: 0.9rem;
    opacity: 0.8;
}

/* ===========================================
   Responsive
   =========================================== */
@media (max-width: 992px) {
    h1 { font-size: 2.8rem; }
    .main-grid, .footer-grid { grid-template-columns: 1fr; }
    .grid-3, .grid-4 { grid-template-columns: repeat(2, 1fr); }
    .experience-badge { left: 20px; }
}

@media (max-width: 768px) {
    h1 { font-size: 2.2rem; }
    h2 { font-size: 1.8rem; }
    
    .nav-list {
        display: none;
        position: absolute;
        top: 90px;
        left: 0;
        width: 100%;
        background: var(--clr-white);
        flex-direction: column;
        padding: 20px;
        box-shadow: var(--shadow-md);
        gap: 15px;
    }

    .nav-list.active {
        display: flex;
    }

    .menu-toggle {
        display: block;
    }

    .nav-actions .btn {
        display: none; /* Hide appointment button on mobile to save space */
    }

    .hero {
        padding: 100px 0;
    }

    .hero p { padding: 0; }
    
    .hero-buttons {
        flex-direction: column;
    }

    .grid-2, .grid-3 { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; }
}
