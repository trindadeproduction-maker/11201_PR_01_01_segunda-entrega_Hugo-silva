# Perfil Profesional Interactivo · ConflictSync Nexus 2026

![ConflictSync Nexus Logo](img/brand-logo.svg)


Proyecto web tipo SPA para evaluar el comportamiento profesional en situaciones de conflicto. 

El resultado se traduce en un arquetipo, métricas de coherencia y un extracto optimizado para CV/LinkedIn.


## Descripción general

ConflictSync Nexus es una experiencia interactiva de evaluación profesional que combina gamificación, fases temáticas y un motor de scoring local. 

La aplicación está diseñada para ayudar a estudiantes y profesionales a comprender su estilo de resolución de conflictos, su coherencia en respuestas y a generar un texto profesional exportable.

## Características principales

* Flujo de usuario gamificado con onboarding, 8 fases y resultados instantáneos.
* Panel de progreso por fase y títulos/íconos únicos para cada etapa.
* Motor de scoring local que produce un índice de resolución de conflictos (CRI).
* Control de consistencia con preguntas espejo y alertas de incoherencia.
* Insignias visuales (`badges`) almacenadas en `localStorage`.
* Temporizador de microinteracciones con 20 segundos por pregunta y reconocimiento de respuestas rápidas.
* Presentación final adaptada al arquetipo con imagen, cita y título de perfil profesional.
* Diseño brutalista cyberpunk con paleta dark neon y tokens de color semánticos.
* Activos SVG para logo, icon mark, app icon y favicon.
* Despliegue local simple y opción de correr en Docker.
* Pruebas unitarias que validan el cálculo de scoring.

## Identidad visual


Activos incluidos:

* `img/brand-logo.svg` — Logotipo primario horizontal.
* `img/brand-logo-stacked.svg` — Logotipo apilado para composiciones verticales.
* `img/icon-mark.svg` — Marca icónica abstracta “N”.
* `img/app-icon.svg` — App icon brutalista con neon cyan.
* `img/favicon.svg` — Favicon SVG optimizado.
* `img/morpheus-tribute.svg` — Ilustración de perfil de resultado inicial / tributo Morpheus.
* `img/profile-match-mediador.svg`, `img/profile-match-competitivo.svg`, `img/profile-match-colaborativo.svg`, `img/profile-match-conciliador.svg`, `img/profile-match-dominante.svg`, `img/profile-match-evitativo.svg` — Ilustraciones de perfil final dinámico según arquetipo.

## Estructura del proyecto

* `index.html` — Interfaz principal y puntos de anclaje para la SPA.
* `css/`
  * `styles.css` — Estilos globales, layout, tokens de color y diseño responsivo.
* `js/`
  * `questions.js` — Banco de preguntas, fases y textos de resultado, incluyendo metadatos para imágenes y citas de perfil final.
  * `scoring.js` — Lógica de scoring, cálculo de CRI y medición de consistencia.
  * `script.js` — Lógica SPA, navegación, temporizador, renderizado y estado.
* `img/`
  * `brand-logo.svg` — Logotipo primario horizontal.
  * `brand-logo-stacked.svg` — Logotipo apilado para composiciones verticales.
  * `icon-mark.svg` — Marca icónica abstracta “N”.
  * `app-icon.svg` — App icon brutalista para dispositivos móviles.
  * `favicon.svg` — Favicon SVG optimizado.
  * `morpheus-tribute.svg` — Ilustración de perfil de resultado inicial / tributo Morpheus.
  * `profile-match-mediador.svg` — Imagen dinámica de perfil final tipo mediador.
  * `profile-match-competitivo.svg` — Imagen dinámica de perfil final tipo competitivo.
  * `profile-match-colaborativo.svg` — Imagen dinámica de perfil final tipo colaborativo.
  * `profile-match-conciliador.svg` — Imagen dinámica de perfil final tipo conciliador.
  * `profile-match-dominante.svg` — Imagen dinámica de perfil final tipo dominante.
  * `profile-match-evitativo.svg` — Imagen dinámica de perfil final tipo evitativo.
* `backend/`
  * `questions.json` — Versión JSON del banco de preguntas para futuras integraciones con API/servidor.
* `Dockerfile` — Imagen estática con `nginx:alpine` para despliegues ligeros.
* `tests/`
  * `scoring.test.js` — Pruebas unitarias del motor de scoring.

## Cómo ejecutar

### Local
1. Abre `index.html` en el navegador.
2. Si prefieres servirlo desde un servidor local, usa `Live Server` en VS Code o cualquier servidor estático.

### Docker
```bash
cd 11201_PR01_test_H
docker build -t conflictsync-2026 .
docker run --rm -p 8080:80 conflictsync-2026
```
3. Accede a `http://localhost:8080`.

### Ejecutar pruebas
```bash
cd 11201_PR01_test_H
node run-tests.cmd
```

## Notas relevantes

* Proyecto construido con HTML, CSS y JavaScript puro; no requiere dependencias externas.
* El motor de scoring está basado en las preguntas definidas en `js/questions.js`.
* El cálculo de CRI normaliza el puntaje de resolución en base a la suma máxima posible y penaliza el perfil evitativo.
* La medición de consistencia usa pares espejo invertidos (`p27/p28`, `p29/p30`, ..., `p37/p38`).
* `backend/questions.json` ofrece la misma estructura de preguntas en formato JSON para una futura API o servidor.
* El dashboard final muestra una imagen y cita adaptadas al arquetipo profesional resultante.
* Funciona en navegadores modernos sin necesidad de build step, ideal para despliegue rápido.
* Las imágenes SVG permiten cambios de marca simples y alta calidad en cualquier escala.

## Resultados

* Perfil profesional en pantalla con nombre del arquetipo y puntuación CRI.
* Indicador de coherencia y alerta visual de respuestas inconsistentes.
* Insignias por fases completadas y progreso guardado en `localStorage`.
* Área de texto para exportar un extracto profesional.
* Botón de copia al portapapeles para facilitar la exportación.
* Alerta de incoherencia activada cuando la consistencia psicométrica cae por debajo del 40 %.

## Estados y mejoras aplicadas

* Creación del proyecto SPA con flujo de preguntas y resultados.
* Implementación del motor de scoring y del registro de respuestas.
* Añadido sistema de insignias (`badges`) y guardado de progreso.
* Integración de fases temáticas con títulos e iconos personalizados.
* Aplicación de identidad de marca ConflictSync Nexus.
* Añadidos activos SVG: `brand-logo.svg`, `brand-logo-stacked.svg`, `icon-mark.svg`, `app-icon.svg` y `favicon.svg`.
* Refactorización de `css/styles.css` a tokens de color semánticos y empeño en eliminar referencias legacy.
* Incorporación de un hito de mitad de recorrido (`midpoint`) y microfeedback de interacción.
* Mejora de la experiencia responsiva y la usabilidad en móviles.
* Validación de la navegación SPA entre onboarding, preguntas, resultados y exportación.
* Mantenimiento del funcionamiento del scoring con pruebas unitarias.
* Documentación en `readme.md` renovada y ampliada al estado actual.

## Historial de cambios

1. Inicial: creación de la SPA, estructura básica de preguntas y resultados.
2. Mejora del scoring local y cálculo de métricas de conflicto.
3. Implementación de `localStorage` para insignias y progreso.
4. Diseño de fases con títulos e iconografía propia.
5. Desarrollo de una identidad visual sólida con assets SVG.
6. Refactorización CSS para tokens de marca y limpieza de variables antiguas.
7. Corrección de comportamiento responsivo y estilización de badges.
8. Actualización completa de `readme.md` para reflejar el historial del proyecto.
9. Añadido soporte dinámico para imagen y frase final según el arquetipo de perfil profesional obtenido.

## Último cambio

* Se añadió la presentación de un resultado final con imagen y cita adaptada al perfil profesional, conservando el historial previo y manteniendo el `readme.md` actualizado con los cambios más recientes.
