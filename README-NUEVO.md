# 🎓 Sistema de Exámenes Web - Guía Completa

Una aplicación web moderna con menú principal estilo videojuego para crear, gestionar y realizar exámenes con diferentes tipos de preguntas.

## 🚀 Características Principales

### **Menú Principal (Estilo Videojuego)**
- 📝 **Crear Examen**: Importar exámenes desde JSON
- 📚 **Retomar Examen**: Continuar exámenes guardados
- 🗑️ **Borrar Examen**: Eliminar exámenes del sistema

### **Sistema de Exámenes**
- **3 Tipos de Preguntas:**
  - 10 preguntas tipo test con opciones múltiples
  - 5 preguntas de teoría con respuestas escritas
  - 5 preguntas de caso de estudio basadas en un contexto

- **Funcionalidades:**
  - ⏱️ Cronómetro de tiempo transcurrido
  - 📊 Barra de progreso en tiempo real
  - 💾 Guardado automático de borradores por examen
  - 📱 Diseño responsive (móvil y escritorio)
  - ✅ Corrección automática de preguntas tipo test
  - 📋 Visualización de respuestas modelo
  - 🎨 Interfaz moderna con animaciones

## 📁 Estructura de Archivos

```
aver2/
├── menu.html          # Menú principal
├── menu.js            # Lógica del menú
├── menu-styles.css    # Estilos del menú
├── exam.html          # Página del examen
├── exam-app.js        # Lógica del examen
├── styles.css         # Estilos del examen
├── exam.json          # Examen de ejemplo (opcional)
└── README.md          # Este archivo
```

## 🛠️ Cómo Usar

### 1. **Iniciar la Aplicación**

Abre `menu.html` en tu navegador web preferido.

### 2. **Crear un Nuevo Examen**

1. Haz clic en **"CREAR EXAMEN"**
2. Pega el JSON del examen en el área de texto
3. Haz clic en **"Validar y Guardar"**
4. El sistema validará la estructura y lo guardará automáticamente

**Ejemplo de JSON válido:**
```json
{
  "title": "Examen de Matemáticas",
  "description": "Evaluación del primer trimestre",
  "sections": {
    "test": {
      "questions": [
        {
          "question": "¿Cuánto es 2 + 2?",
          "options": ["3", "4", "5", "6"],
          "correctAnswer": 1
        }
      ]
    },
    "theory": {
      "questions": [
        {
          "question": "Explica el teorema de Pitágoras",
          "modelAnswer": "El teorema de Pitágoras establece que..."
        }
      ]
    },
    "cases": {
      "context": "Un triángulo tiene lados de 3, 4 y 5 unidades.",
      "questions": [
        {
          "question": "¿Es un triángulo rectángulo?",
          "modelAnswer": "Sí, porque cumple a² + b² = c²"
        }
      ]
    }
  }
}
```

### 3. **Retomar un Examen**

1. Haz clic en **"RETOMAR EXAMEN"**
2. Selecciona el examen de la lista
3. Si hay un borrador guardado, se mostrará un badge 📝
4. Continúa donde lo dejaste

### 4. **Realizar el Examen**

- Navega entre las secciones con las pestañas
- **Tipo Test**: Haz clic para seleccionar/deseleccionar
- **Teoría y Casos**: Escribe en el área de texto
- El progreso se guarda automáticamente
- Usa **"Guardar Borrador"** para guardar manualmente
- Usa **"Borrar Borrador"** para empezar de nuevo
- Usa **"Salir"** para volver al menú (guarda automáticamente)

### 5. **Enviar el Examen**

1. Haz clic en **"✓ Enviar Examen"**
2. Confirma tu decisión
3. Revisa tus resultados:
   - Preguntas tipo test: Corrección automática
   - Teoría y casos: Comparación con respuesta modelo

### 6. **Borrar un Examen**

1. Haz clic en **"BORRAR EXAMEN"**
2. Selecciona el examen a eliminar
3. Confirma la eliminación
4. El examen y su borrador se eliminarán permanentemente

## ⚙️ Estructura del JSON del Examen

### **Propiedades Raíz**
- `title` (string): Título del examen
- `description` (string): Descripción breve

### **Secciones**

#### **1. test** - Preguntas Tipo Test
```json
{
  "questions": [
    {
      "question": "Texto de la pregunta",
      "options": ["Opción A", "Opción B", "Opción C", "Opción D"],
      "correctAnswer": 1  // Índice (0-3) de la respuesta correcta
    }
  ]
}
```

#### **2. theory** - Preguntas de Teoría
```json
{
  "questions": [
    {
      "question": "Pregunta de teoría",
      "modelAnswer": "Respuesta modelo del profesor"
    }
  ]
}
```

#### **3. cases** - Casos de Estudio
```json
{
  "context": "Contexto compartido para todas las preguntas del caso",
  "questions": [
    {
      "question": "Pregunta sobre el caso",
      "modelAnswer": "Respuesta esperada"
    }
  ]
}
```

## 💾 Sistema de Almacenamiento

La aplicación usa **LocalStorage** del navegador para:
- Guardar todos los exámenes creados
- Guardar borradores individuales por examen
- Identificar exámenes con IDs únicos automáticos

**Formato de ID**: `exam_[timestamp]_[random]`
- Ejemplo: `exam_1729534800123_abc123xyz`

**Nota**: Los datos se guardan localmente en tu navegador. No se sincronizan entre dispositivos.

## 🎨 Personalizar Estilos

### **Menú Principal (menu-styles.css)**
- Fondo animado estilo espacio
- Colores de neón personalizables
- Efectos de hover y animaciones

### **Examen (styles.css)**
- Gradientes principales:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 📊 Sistema de Puntuación

- **Preguntas Tipo Test**: 10 puntos (corrección automática)
- **Preguntas de Teoría**: 5 puntos (evaluación manual)
- **Preguntas de Casos**: 5 puntos (evaluación manual)
- **Total**: 20 puntos

## 🌐 Compatibilidad

- ✅ Chrome/Edge (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- 📱 Dispositivos móviles (responsive)

## 🔧 Características Técnicas

- **Sin dependencias externas**: Vanilla JavaScript puro
- **LocalStorage**: Persistencia de datos en el navegador
- **SessionStorage**: Transferencia de datos entre páginas
- **Responsive Design**: CSS Grid y Flexbox
- **Animaciones**: CSS Transitions y Keyframes
- **Validación**: JSON Schema validation
- **IDs únicos**: Timestamp + Random string

## 📝 Validación del JSON

El sistema valida automáticamente:
- ✓ Presencia de propiedades requeridas
- ✓ Tipos de datos correctos
- ✓ Estructura de arrays
- ✓ Opciones y respuestas correctas en test
- ✓ Contexto en casos de estudio
- ✓ Respuestas modelo en teoría y casos

## ⚠️ Notas Importantes

1. **Los exámenes se guardan en el navegador**: No se pierden al cerrar la pestaña
2. **Borradores separados**: Cada examen tiene su propio borrador
3. **IDs automáticos**: No necesitas asignar nombres manualmente
4. **Sin servidor**: Todo funciona offline
5. **Límite de almacenamiento**: ~5-10MB dependiendo del navegador
6. **Limpiar navegador**: Si limpias el LocalStorage, perderás todos los exámenes

## 🚀 Flujo de Trabajo Típico

```
1. Abrir menu.html
   ↓
2. Crear Examen (pegar JSON)
   ↓
3. Retomar Examen (seleccionar de la lista)
   ↓
4. Realizar examen (responder preguntas)
   ↓
5. Guardar borrador (opcional, se guarda automáticamente)
   ↓
6. Enviar examen
   ↓
7. Ver resultados
   ↓
8. Volver al menú
```

## 🆘 Solución de Problemas

### **El examen no carga**
- Verifica que hayas seleccionado un examen desde el menú
- Asegúrate de que el JSON esté bien formateado

### **Se perdió mi progreso**
- Los borradores se guardan automáticamente
- Verifica que no hayas limpiado el LocalStorage del navegador

### **Error de validación**
- Revisa que el JSON cumpla con la estructura requerida
- Lee los mensajes de error específicos

### **No aparecen mis exámenes**
- Verifica que no hayas cambiado de navegador
- Los datos no se sincronizan entre navegadores

## 📄 Licencia

Este proyecto es de código abierto y puede ser usado libremente para fines educativos.

---

**Desarrollado con ❤️ para facilitar la evaluación educativa**

## 🎮 ¡Disfruta del sistema de exámenes!
