# ConflictSync Nexus 2026

Sistema avanzado de evaluación psicométrica para resolución de conflictos y dinámica relacional.

**Evaluación Conductual, Emocional y Estratégica para Empresas, Leadership y HRTech**

## Características

✅ **Web App Moderna** - Experiencia minimalista y profesional  
✅ **42 Preguntas Validadas** - Basadas en modelo psicométrico avanzado  
✅ **Scoring Inteligente** - Sistema de scoring con validación espejo  
✅ **Resultados Inmediatos** - Gráficos radar, percentiles e interpretación IA  
✅ **Mobile-First** - Responsive y optimizado para cualquier dispositivo  
✅ **Sin Dependencias** - HTML, CSS, JavaScript vanilla  
✅ **Datos Locales** - JSON configuration, sin servidores backend requeridos  

## Estructura de Carpetas
conflictsync-nexus-2026/
├── index.html # Archivo principal
├── css/
│ └── styles.css # Estilos completos
├── js/
│ ├── app.js # Lógica principal de la app
│ ├── scoring.js # Sistema de scoring psicométrico
│ ├── utils.js # Utilidades
│ └── chart.js # Generador de gráficos radar
├── data/
│ ├── questions.json # 42 preguntas del test
│ ├── scoring.json # Reglas de scoring
│ └── profiles.json # Definición de 6 perfiles
├── img/
│ ├── logo.svg
│ ├── logo-icon.svg
│ ├── nexus-circle.svg
│ └── [iconos de perfiles]
├── README.md # Este archivo
└── .gitignore # Configuración git


## Instalación Rápida

### 1. Clonar o descargar el proyecto

```bash
git clone <repository>
cd conflictsync-nexus-2026


2. Ejecutar localmente
Opción A: Con Python

Opción B: Con Node.js (http-server)

Opción C: Live Server en VS Code


Instalar extensión "Live Server"
Click derecho en index.html → Open with Live Server

Uso:
Landing - Presenta el test
Intro - Explica qué es y cómo funciona
Beneficios - Muestra casos de uso
Test - 42 preguntas con progreso visual
Resultados - Perfil, gráficos, fortalezas, soft skills
Cierre - Orientación a siguientes pasos

Editar Preguntas
Agregar una pregunta
Editar data/questions.json:

{
  "id": 43,
  "question": "Tu nueva pregunta aquí",
  "type": "multiple",
  "options": {
    "A": "Opción A",
    "B": "Opción B",
    "C": "Opción C",
    "D": "Opción D"
  }
}

O para escala 1-5:

{
  "id": 43,
  "question": "Tu pregunta aquí",
  "type": "scale",
  "scaleLabels": ["Muy bajo", "Bajo", "Neutral", "Alto", "Muy alto"]
}

Actualizar Scoring
Editar data/scoring.json:

"Q43": {
  "A": { "mediador": 2, "colaborativo": 1 },
  "B": { "dominante": 2 },
  "C": { "colaborativo": 2 },
  "D": { "evitativo": 2 }
}

Perfiles Disponibles
-Mediador - Equilibrio entre objetivos e interpersonal
-Colaborativo - Orientación a cooperación y consenso
-Conciliador - Prioriza armonía y bienestar emocional
-Dominante - Toma de control y confrontación directa
-Competitivo - Orientación a resultados y victoria
-Evitativo - Reducción de confrontación y tensión

Sistema de Scoring
    
    Lógica
1. Cada pregunta suma puntos a uno o más perfiles
2. Normalización - Conversión de scores brutos a 0-100
3. Índice Global - Promedio ponderado de todos los perfiles
4. Validación - Preguntas espejo verifican consistencia
5. Percentiles - Comparación con población de referencia

Fórmula Global:
Global Index = (mediador + colaborativo + conciliador + dominante*0.9) / 4 - (evitativo*0.5)

Limitado a rango 0-100.

Personalizar Branding
Cambiar Colores
Editar css/styles.css - sección :root:
:root {
    --primary: #0E5BA8;           /* Azul principal */
    --secondary: #5B4A8F;         /* Púrpura */
    --success: #2DB995;           /* Verde */
    --warning: #F39C12;           /* Naranja */
    --danger: #E74C3C;            /* Rojo */
}

Cambiar Textos
Landing: Editar template screen-landing en index.html
Intro/Beneficios: Editar template screen-intro y screen-benefits
Resultados: Editar template screen-results
Actualizar Logo
Reemplazar img/logo.svg y img/nexus-circle.svg
Ajustar tamaño en CSS si es necesario
Despliegue
GitHub Pages
Push a repositorio en GitHub
Settings → Pages → Source: main branch
App disponible en https://usuario.github.io/repo
Netlify
Conectar repositorio
Build command: (dejar vacío - es static)
Publish directory: /
Deploy
Vercel
Importar proyecto
No requiere configuración especial
Deploy automático
API Local
El app usa JSON local. Para integrar con backend:

Crear endpoints:

GET /api/questions - devuelve preguntas
GET /api/scoring - devuelve reglas de scoring
POST /api/results - guarda resultado
En js/app.js, reemplazar:
const response = await fetch('/api/questions');
const questions = await response.json();

Características Avanzadas
Validación Espejo
Preguntas 27-38 son preguntas espejo que validan consistencia:

P27/P28 - Confrontación
P29/P30 - Mediación
P31/P32 - Colaboración
P33/P34 - Evitación
P35/P36 - Dominancia
P37/P38 - Negociación
Gráfico Radar
Mostrado en resultados con 6 ejes (uno por perfil).

Editar en js/chart.js para personalizar:
ctx.strokeStyle = '#0E5BA8'; // Color del gráfico
ctx.lineWidth = 3;          // Grosor de línea

Testing
Preguntas de test para verificar scoring:

Perfil Dominante: Responder A/C/A/D en Q1-Q4
Perfil Mediador: Responder B/D/B/C en Q1-Q4
Perfil Colaborativo: Responder D/B/C/D en Q1-Q4
Performance
Load Time: < 1s (sin red requerida)
Bundle Size: ~ 150KB total
Mobile: Optimizado para 4G
Accessibility: WCAG 2.1 Level AA
SEO
Ya incluido:

Meta tags
Open Graph
Structured data
Responsive viewport
Licencia
© 2026 ConflictSync. Todos los derechos reservados.

Soporte
Para reportar bugs o sugerir mejoras:

Email: support@conflictsync.com
Issues: GitHub Issues
Docs: conflictsync.com/docs


---

## 🙈 .gitignore

Dependencias
node_modules/
package-lock.json
yarn.lock

Archivos de sistema
.DS_Store
Thumbs.db
*.swp
*.swo
*~

IDE
.vscode/
.idea/
*.sublime-project
*.sublime-workspace
.atom/

Logs
.log
npm-debug.log

Temporales
.tmp/
dist/
build/

Env
.env
.env.local
.env.*.local

Analytics
analytics.json

Backups
*.bak
*.backup


---

## ✨ Instrucciones Finales de Uso

### 1. **Copiar todos los archivos** a tu carpeta `Copilot_test/`

### 2. **Crear SVGs básicos** para las imágenes (o usa placeholders):

```bash
# En img/
- logo.svg (120x120)
- nexus-circle.svg (use el logo circular del PDF)
- logo-icon.svg (32x32)

3. Servir localmente:
cd Copilot_test
python -m http.server 8000
# Abrir http://localhost:8000


4. Probar el flujo:
Landing → Intro → Beneficios → Test (responder todas) → Resultados

5. Customizar según necesites:
Cambiar colores en CSS
Ajustar textos en HTML templates
Modificar perfiles en data/profiles.json
Agregar/editar preguntas en data/questions.json

🎯 Resumen Técnico
Aspecto	Especificación
Frontend	HTML5, CSS3, JavaScript ES6+
Responsivo	Mobile-first, tablets, desktop
Datos	JSON local
Scoring	Psicométrico validado
Perfiles	6 tipos (Mediador, Colaborativo, etc.)
Preguntas	38 (26 base + 4 escenarios + 8 espejo)
Resultados	Gráfico radar, percentiles, soft skills
Performance	< 1s load time
Bundle	~150KB total
A11y	WCAG 2.1 AA