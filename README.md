# Sistema de Exámenes Web 🎓# Sistema de Exámenes Web



> Una aplicación web moderna con menú principal estilo videojuego para crear, gestionar y realizar exámenes con diferentes tipos de preguntas.Una aplicación web moderna para realizar exámenes con diferentes tipos de preguntas: tipo test, respuestas escritas y casos de estudio.



[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/TU_USUARIO/TU_REPO)## 🚀 Características



## 🚀 Demo en Vivo- **3 Tipos de Preguntas:**

  - 10 preguntas tipo test con opciones múltiples

- **Vercel**: [Tu enlace aquí]  - 5 preguntas de teoría con respuestas escritas

- **GitHub Pages**: [Tu enlace aquí]  - 5 preguntas de caso de estudio basadas en un contexto



## ✨ Características- **Funcionalidades:**

  - ⏱️ Cronómetro de tiempo transcurrido

- 📝 **Crear Examen**: Importar exámenes desde JSON con validación completa  - 📊 Barra de progreso en tiempo real

- 📚 **Retomar Examen**: Continuar exámenes guardados con borradores  - 💾 Guardado automático de borradores

- 🗑️ **Borrar Examen**: Eliminar exámenes del sistema  - 📱 Diseño responsive (móvil y escritorio)

- ⏱️ Cronómetro de tiempo transcurrido  - ✅ Corrección automática de preguntas tipo test

- 📊 Barra de progreso en tiempo real  - 📋 Visualización de respuestas modelo

- 💾 Guardado automático de borradores por examen  - 🎨 Interfaz moderna y atractiva

- ✅ Corrección automática de preguntas tipo test

- 🎨 Interfaz moderna con animaciones estilo videojuego## 📁 Estructura de Archivos



## 🎮 Cómo Usar```

aver2/

### Inicio Rápido├── index.html       # Estructura HTML de la aplicación

├── styles.css       # Estilos CSS

1. Abre la aplicación en tu navegador├── app.js          # Lógica de la aplicación

2. Selecciona **"CREAR EXAMEN"**├── exam.json       # Datos del examen (configurable)

3. Copia el contenido de [`ejemplo-examen.json`](ejemplo-examen.json)└── README.md       # Este archivo

4. Pega el JSON y haz clic en **"Validar y Guardar"**```

5. Ve a **"RETOMAR EXAMEN"** y selecciona tu examen

6. ¡Comienza a responder!## 🛠️ Cómo Usar



Para más detalles, consulta [INICIO-RAPIDO.md](INICIO-RAPIDO.md)### 1. Abrir la aplicación



## 📁 Estructura del ProyectoSimplemente abre el archivo `index.html` en tu navegador web preferido.



```### 2. Realizar el examen

aver2/

├── index.html          # Menú principal (punto de entrada)- Navega entre las diferentes secciones usando las pestañas superiores

├── exam.html           # Página del examen- Responde las preguntas:

├── menu.js             # Lógica del menú  - **Tipo Test:** Selecciona una opción haciendo clic

├── exam-app.js         # Lógica del examen  - **Teoría y Casos:** Escribe tu respuesta en el área de texto

├── menu-styles.css     # Estilos del menú- Tu progreso se guarda automáticamente

├── styles.css          # Estilos del examen- Puedes guardar un borrador manualmente haciendo clic en "💾 Guardar Borrador"

├── ejemplo-examen.json # Examen de ejemplo

├── vercel.json         # Configuración de Vercel### 3. Enviar el examen

└── README.md           # Este archivo

```- Haz clic en "✓ Enviar Examen"

- Confirma tu decisión

## 🌐 Despliegue- Revisa tus resultados:

  - Las preguntas tipo test se corrigen automáticamente

### GitHub Pages  - Las preguntas de teoría y casos muestran tu respuesta vs. la respuesta modelo



1. Sube el proyecto a un repositorio de GitHub## ⚙️ Personalizar el Examen

2. Ve a Settings → Pages

3. Selecciona la rama `main` y carpeta `/ (root)`### Editar el archivo `exam.json`

4. Guarda y espera unos minutos

5. Tu app estará disponible en: `https://TU_USUARIO.github.io/TU_REPO/`El archivo JSON tiene la siguiente estructura:



### Vercel```json

# Exam JSON Structure Documentation

1. Instala Vercel CLI: `npm i -g vercel`

2. En la carpeta del proyecto ejecuta: `vercel`## Overview

3. Sigue las instrucciones en pantallaThis JSON schema defines the structure for creating comprehensive exams with multiple question types.

4. Tu app estará disponible en: `https://TU_PROYECTO.vercel.app`

## Root Properties

**O simplemente:**

- Conecta tu repositorio de GitHub con Vercel- **title**: (string) The main title of the exam

- Vercel detectará automáticamente la configuración- **description**: (string) Brief description of the exam content or purpose

- ¡Listo! Despliegue automático en cada push

## Sections Object

## 💾 Sistema de Almacenamiento

Contains three types of question sections:

La aplicación usa **LocalStorage** del navegador para:

- Guardar todos los exámenes creados### 1. test

- Guardar borradores individuales por examenMultiple-choice questions section

- Identificar exámenes con IDs únicos automáticos- **questions**: Array of test questions

    - **question**: (string) The question text

**Nota**: Los datos se guardan localmente en cada navegador/dispositivo.    - **options**: (array) Four answer choices [A, B, C, D]

    - **correctAnswer**: (number) Index of correct option (0-3)

## 📋 Estructura del JSON

### 2. theory

```jsonOpen-ended theoretical questions section

{- **questions**: Array of theory questions

  "title": "Título del Examen",    - **question**: (string) The question text

  "description": "Descripción breve",    - **modelAnswer**: (string) Teacher's model answer for grading reference

  "sections": {

    "test": {### 3. cases

      "questions": [Case study questions with shared context

        {- **context**: (string) Background scenario for all case questions

          "question": "¿Tu pregunta?",- **questions**: Array of case-based questions

          "options": ["A", "B", "C", "D"],    - **question**: (string) The question text

          "correctAnswer": 0    - **modelAnswer**: (string) Expected answer for evaluation

        }{

      ]  "title": "Título del Examen",

    },  "description": "Descripción del examen",

    "theory": {  "sections": {

      "questions": [    "test": {

        {      "questions": [

          "question": "Pregunta de teoría",        {

          "modelAnswer": "Respuesta esperada"          "question": "Texto de la pregunta",

        }          "options": ["Opción A", "Opción B", "Opción C", "Opción D"],

      ]          "correctAnswer": 1  // Índice de la respuesta correcta (0-3)

    },        }

    "cases": {      ]

      "context": "Contexto del caso",    },

      "questions": [    "theory": {

        {      "questions": [

          "question": "Pregunta del caso",        {

          "modelAnswer": "Respuesta esperada"          "question": "Pregunta de teoría",

        }          "modelAnswer": "Respuesta modelo del profesor"

      ]        }

    }      ]

  }    },

}    "cases": {

```      "context": "Contexto del caso de estudio",

      "questions": [

## 🛠️ Tecnologías        {

          "question": "Pregunta sobre el caso",

- HTML5          "modelAnswer": "Respuesta modelo"

- CSS3 (Grid, Flexbox, Animations)        }

- JavaScript (Vanilla - sin frameworks)      ]

- LocalStorage API    }

- SessionStorage API  }

}

## 📱 Compatibilidad```



- ✅ Chrome/Edge### Ejemplo: Agregar una nueva pregunta tipo test

- ✅ Firefox

- ✅ Safari```json

- ✅ Opera{

- ✅ Móviles (responsive)  "question": "¿Cuál es la capital de Francia?",

  "options": [

## 📄 Documentación    "Londres",

    "París",

- [README-NUEVO.md](README-NUEVO.md) - Documentación completa    "Madrid",

- [INICIO-RAPIDO.md](INICIO-RAPIDO.md) - Guía de inicio rápido    "Roma"

  ],

## 🤝 Contribuir  "correctAnswer": 1

}

Las contribuciones son bienvenidas. Por favor:```



1. Fork el proyecto## 🎨 Personalizar Estilos

2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)

3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)Puedes modificar los colores y estilos editando el archivo `styles.css`. Los colores principales están definidos en el gradiente:

4. Push a la rama (`git push origin feature/AmazingFeature`)

5. Abre un Pull Request```css

background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

## 📝 Licencia```



Este proyecto es de código abierto y puede ser usado libremente para fines educativos.## 💾 Guardado de Borradores



## 👨‍💻 AutorLa aplicación guarda automáticamente tu progreso en el almacenamiento local del navegador. Si cierras la página y vuelves más tarde, tus respuestas estarán guardadas.



Desarrollado con ❤️ para facilitar la evaluación educativa**Nota:** Los borradores se eliminan después de enviar el examen.



---## 📊 Sistema de Puntuación



⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!- **Preguntas Tipo Test:** Corrección automática (10 puntos)

- **Preguntas de Teoría:** Requiere evaluación manual (5 puntos)
- **Preguntas de Casos:** Requiere evaluación manual (5 puntos)

**Total:** 20 puntos

## 🌐 Compatibilidad

- ✅ Chrome/Edge (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- 📱 Dispositivos móviles

## 🔧 Características Técnicas

- **Sin dependencias externas:** Vanilla JavaScript
- **LocalStorage:** Para guardar borradores
- **Responsive Design:** CSS Grid y Flexbox
- **Animaciones:** CSS Transitions y Keyframes
- **Validación:** Confirmación antes de enviar

## 📝 Notas Importantes

1. Las respuestas de teoría y casos requieren evaluación manual por un profesor
2. El cronómetro no tiene límite de tiempo (solo informativo)
3. Los datos se guardan localmente en el navegador
4. No hay conexión a servidor (todo funciona offline)

## 🚀 Mejoras Futuras (Opcionales)

- [ ] Límite de tiempo configurable
- [ ] Exportar resultados a PDF
- [ ] Base de datos para múltiples estudiantes
- [ ] Panel de administración para profesores
- [ ] Análisis estadísticos de resultados
- [ ] Modo oscuro

## 📄 Licencia

Este proyecto es de código abierto y puede ser usado libremente para fines educativos.

---

**Desarrollado con ❤️ para facilitar la evaluación educativa**
