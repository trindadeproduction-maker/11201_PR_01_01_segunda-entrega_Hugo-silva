![ConflictSync](img/logo.conflict.png)

# ConflictSync Nexus 2026

ConflictSync Nexus 2026 es una aplicacion web estatica para evaluar estilos de resolucion de conflictos, dinamica relacional y patrones de respuesta profesional mediante preguntas psicometricas, scoring local y visualizacion de resultados.

La aplicacion esta construida con HTML, CSS y JavaScript vanilla. No requiere backend ni proceso de build.

## Estado Actual

- SPA basada en templates HTML y navegacion por hash.
- Tres niveles de evaluacion: Essential, Advanced y Premium.
- Carga dinamica de preguntas desde archivos JSON locales.
- Scoring local por dimensiones y perfil principal.
- Resultados con indice global, radar de tres capas, percentiles, fortalezas y soft skills.
- Analitica comparativa guardada en `localStorage`.
- Detector visual de respuesta rapida: si el usuario responde en menos de 3 segundos aparece la alerta inferior `vas muy rapido`.
- Diseno responsive con glassmorphism y layout estabilizado para la pagina de resultados.

## Estructura Del Proyecto

```text
.
|-- index.html
|-- readme.md
|-- TODO.md
|-- css/
|   `-- styles.css
|-- data/
|   |-- questions-essential.json
|   |-- questions-advanced.json
|   |-- questions-premium.json
|   |-- questions.json
|   |-- profiles.json
|   `-- scoring.json
|-- img/
|   |-- logo.conflict.png
|   |-- NTEC_05_logo nexis.png
|   |-- NTEC_05_logo_nexus_02.png
|   |-- NTEC_05_logo_nexus_03.png
|   |-- NTEC_05_logo_nexus_04.png
|   |-- NTEC_05_logo_nexus_05.png
|   `-- NTEC_05_logo_nexus_06.png
`-- js/
    |-- analytics.js
    |-- app.js
    |-- chart.js
    |-- scoring.js
    |-- testModeManager.js
    |-- ui.js
    `-- utils.js
```

## Ejecucion Local

Como la aplicacion usa `fetch()` para cargar archivos JSON, lo recomendable es servir la carpeta con un servidor estatico.

Con Node.js:

```bash
npx serve .
```

O con cualquier servidor estatico equivalente:

```bash
npx http-server .
```

Tambien se puede usar la extension Live Server de VS Code.

Abrir `index.html` directamente puede fallar en algunos navegadores por restricciones CORS sobre archivos locales.

## Flujo De Pantallas

La navegacion se realiza mediante `window.location.hash`.

Pantallas principales:

- `#landing`
- `#welcome`
- `#conflictsync`
- `#intro`
- `#benefits`
- `#test-selector`
- `#test`
- `#results`
- `#comparative`

## Modos De Evaluacion

Los modos estan definidos en `js/app.js`.

| Modo | Preguntas | Archivo | Acceso |
| --- | ---: | --- | --- |
| Essential | 20 | `data/questions-essential.json` | Publico |
| Advanced | 38 | `data/questions-advanced.json` | Requiere autenticacion demo |
| Premium | 80 | `data/questions-premium.json` | Requiere premium demo |

En la version actual, los requisitos de autenticacion y premium funcionan en modo demo: la app muestra una alerta y habilita el acceso para continuar.

## Datos

### Preguntas

Los datasets activos son:

- `data/questions-essential.json`
- `data/questions-advanced.json`
- `data/questions-premium.json`

`data/questions.json` se mantiene como archivo legacy.

Tipos soportados:

- `scale`
- `scenario`
- `multiple` / `choice`

Dimensiones usadas actualmente:

- `cooperacion`
- `evitacion`
- `asertividad`
- `negociacion`
- `empatia`
- `regulacion_emocional`
- `colaboracion`

### Perfiles

Los perfiles se definen en `data/profiles.json`:

- Mediador
- Colaborativo
- Conciliador
- Dominante
- Competitivo
- Evitativo

Cada perfil puede incluir interpretacion, descripcion detallada, fortalezas y soft skills.

### Scoring

El motor principal esta en `js/scoring.js`.

El calculo actual:

- Lee respuestas y preguntas servidas.
- Normaliza tipos de pregunta.
- Calcula puntuacion por dimension.
- Normaliza cada dimension de 0 a 100.
- Calcula `globalIndex` como promedio de dimensiones.
- Determina `primaryProfile` por afinidad con las dimensiones.

`data/scoring.json` contiene una matriz legacy y se conserva por compatibilidad, pero el motor actual puede extraer dimensiones directamente desde los datasets de preguntas.

## Resultados

La pantalla de resultados muestra:

- Perfil principal.
- Indice global.
- Validacion psicometrica: velocidad, consistencia, coherencia y fiabilidad.
- Radar modular de tres capas:
  - Tu resultado.
  - Media de tu dimension.
  - Media general.
- Percentiles por dimension.
- Narrativa interpretativa.
- Fortalezas.
- Soft skills.

La seccion Radar y el layout de resultados estan estabilizados en CSS para desktop, tablet y movil.

## Detector De Respuesta Rapida

El detector se ejecuta al responder una pregunta.

Regla actual:

- Si el usuario responde en menos de `3000ms`, se muestra una alerta inferior con el texto `vas muy rapido`.
- La alerta es visual y no bloquea la respuesta.
- El tiempo de respuesta se guarda en `state.timingsMs`.
- Las metricas de fiabilidad usan esos tiempos para calcular velocidad y coherencia.

## Analitica Comparativa

`js/analytics.js` guarda resultados en `localStorage` con la clave:

```text
conflictSyncResults
```

La pantalla comparativa permite agrupar datos por:

- Pais.
- Genero.
- Edad.
- Contexto personalizado.

Exportaciones disponibles desde analitica:

- JSON completo.
- CSV comparativo por grupo.

## Funcionalidades Placeholder

Estas acciones existen en la interfaz, pero actualmente muestran alertas simples o estan pendientes de implementacion completa:

- Descargar PDF.
- Copiar habilidades para CV.
- Abrir LinkedIn.

Metodos relacionados en `js/app.js`:

- `downloadPDF()`
- `copyCVSkills()`
- `openLinkedIn()`

## Personalizacion Visual

Los estilos principales estan en `css/styles.css`.

Variables y temas relevantes:

- Colores base en `:root`.
- Estilos de pantallas y glass panels.
- Layout de test.
- Layout de resultados.
- Alertas de respuesta rapida.
- Responsive breakpoints.

Imagenes y branding estan en `img/`.

## Desarrollo

No hay dependencias obligatorias ni build step.

Comprobaciones utiles:

```bash
node --check js/app.js
node --check js/ui.js
node --check js/scoring.js
node --check js/chart.js
node --check js/analytics.js
```

Para validar JSON:

```bash
node -e "JSON.parse(require('fs').readFileSync('data/questions-essential.json','utf8'))"
```

## Despliegue

Puede desplegarse como sitio estatico en:

- GitHub Pages.
- Netlify.
- Vercel.
- Cualquier hosting estatico.

No requiere backend, Docker ni React para funcionar.

## Roadmap Sugerido

- Implementar descarga PDF real.
- Implementar copia real de habilidades/CV.
- Conectar LinkedIn o reemplazarlo por una accion exportable segura.
- Anadir tests automatizados para `ScoringEngine`.
- Normalizar codificacion de textos a UTF-8 en todos los archivos.
- Revisar `data/scoring.json` y decidir si se migra o se elimina como legacy.
- Anadir configuracion formal de dimensiones en `data/scoring.json`.

## Licencia

(c) 2026 ConflictSync Nexus. Todos los derechos reservados.
