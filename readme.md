# ConflictSync Nexus 2026

![ConflictSync Nexus Logo](img/logo.conflict.png)

**Sistema avanzado de evaluación psicométrica e interactiva para análisis de conflicto, comportamiento profesional y generación de perfiles de liderazgo.**

---

## 🧠 Descripción general

ConflictSync Nexus 2026 es una **SPA (Single Page Application)** diseñada para evaluar el comportamiento de usuarios en situaciones de conflicto mediante un sistema psicométrico, gamificación y scoring local.

El resultado genera un **arquetipo profesional**, métricas de coherencia, un índice de resolución de conflictos (CRI) y un **extracto exportable para CV / LinkedIn**.

La aplicación funciona completamente en **frontend puro (HTML, CSS, JavaScript vanilla)** sin dependencias ni backend obligatorio.

---

## 🚀 Demo / Repositorio

https://github.com/trindadeproduction-maker/11201_PR_01_01_TEST-Hugo-silva.git

---

## ✨ Características principales

### 🎯 Evaluación psicométrica
- 42+ preguntas validadas (incluyendo escenarios y espejo)
- Tipos de respuesta: opción múltiple y escala Likert
- Validación de consistencia con preguntas espejo

### 🧮 Motor de scoring
- Cálculo de perfiles (6 arquetipos)
- Índice global de conflicto (CRI)
- Normalización 0–100
- Penalización del perfil evitativo
- Validación de coherencia de respuestas

### 🎮 Experiencia gamificada
- Flujo tipo SPA con fases progresivas
- Onboarding + 8 fases de interacción
- Microinteracciones con temporizador (20s por pregunta)
- Reconocimiento de respuestas rápidas
- Insignias (badges) en `localStorage`

### 📊 Resultados avanzados
- Gráfico radar multi-perfil
- Percentiles comparativos
- Interpretación automática tipo IA
- Extracto profesional para CV / LinkedIn
- Alertas de incoherencia (<40%)

### 📱 UX / UI
- Mobile-first responsive design
- Diseño brutalista cyberpunk (dark neon)
- Interfaz minimalista y profesional
- Optimizado para < 1s load time

### ⚙️ Arquitectura
- Sin backend obligatorio
- Datos 100% JSON local
- Modular JS (scoring, UI, utils, charts)
- Compatible con despliegue estático

---

## 🧩 Perfiles psicológicos

- **Mediador** → equilibrio entre objetivos y relaciones  
- **Colaborativo** → cooperación y consenso  
- **Conciliador** → armonía y bienestar emocional  
- **Dominante** → control y confrontación directa  
- **Competitivo** → orientación a resultados  
- **Evitativo** → minimización del conflicto  

---

## 🧠 Sistema CRI (Conflict Resolution Index)

El índice global se calcula mediante ponderación de perfiles:


📌 Rango final normalizado: **0 – 100**

---

## 🧪 Consistencia psicométrica

- Preguntas espejo: Q27–Q38
- Detecta contradicciones de estilo de respuesta:
  - Confrontación
  - Mediación
  - Colaboración
  - Evitación
  - Dominancia
  - Negociación

---

## 📁 Estructura del proyecto

conflictsync-nexus-2026/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── scoring.js
│   ├── utils.js
│   └── chart.js
├── data/
│   ├── questions.json
│   ├── scoring.json
│   └── profiles.json
├── img/
│   ├── logo.svg
│   ├── logo-icon.svg
│   ├── nexus-circle.svg
│   ├── brand-logo.svg
│   ├── app-icon.svg
│   ├── favicon.svg
│   └── profile illustrations (*.svg)
├── tests/
├── backend/ (opcional API futura)
└── README.md

---

## ⚙️ Instalación y ejecución

### Clonar repositorio

git clone https://github.com/trindadeproduction-maker/11201_PR_01_01_TEST-Hugo-silva.git  
cd conflictsync-nexus-2026  

---

### Ejecutar localmente

Opción A: abrir `index.html` en navegador

Opción B (VS Code):
- Instalar Live Server
- Click derecho → Open with Live Server

---

## 🎨 Personalización visual

### Colores principales

:root {
  --primary: #0E5BA8;
  --secondary: #5B4A8F;
  --success: #2DB995;
  --warning: #F39C12;
  --danger: #E74C3C;
}

### Branding
- Reemplazar SVG en `/img`
- logo.svg
- brand-logo.svg
- app-icon.svg

---

## ✏️ Personalización de contenido

Preguntas:
data/questions.json

Scoring:
data/scoring.json

Perfiles:
data/profiles.json

---

## 📊 Resultados del sistema

- Perfil psicológico final
- Índice CRI (0–100)
- Radar chart de 6 ejes
- Percentiles comparativos
- Texto exportable profesional
- Insignias de progreso
- Alertas de coherencia

---

## 🧩 Características avanzadas

- Validación espejo psicométrica
- Microinteracciones temporizadas
- Guardado de progreso en localStorage
- Generación de arquetipo dinámico
- Exportación de texto profesional
- Diseño responsive completo
- SEO básico (meta + Open Graph)

---

## 🧪 Testing

- Pruebas unitarias para scoring
- Validación de consistencia
- Casos simulados:
  - Dominante
  - Mediador
  - Colaborativo

---

## ⚡ Performance

- Load time: < 1s
- Bundle: ~150KB
- Sin dependencias externas
- Compatible con móviles 4G
- WCAG 2.1 AA

---

## 🌐 Deploy

GitHub Pages:
- Push a main branch
- Settings → Pages → enable

Netlify / Vercel:
- Import repo
- Deploy sin build step

---

## 🧾 Licencia

© 2026 ConflictSync Nexus. Todos los derechos reservados.

---

## 📩 Soporte

Email: support@conflictsync.com  
GitHub Issues: disponible en repositorio  
Docs: conflictsync.com/docs  

---

## 🧭 Nota final

Este proyecto combina:

- Psicología conductual aplicada  
- UX gamificada  
- Scoring analítico local  
- Identidad visual cyberpunk profesional  

Diseñado para educación, HRTech y evaluación de liderazgo.
