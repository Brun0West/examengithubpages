# 🚀 INICIO RÁPIDO

## ¡Bienvenido al Sistema de Exámenes!

### Paso 1: Abrir el Menú Principal
Abre el archivo **`menu.html`** en tu navegador web.

### Paso 2: Probar con el Examen de Ejemplo

1. Abre el archivo **`ejemplo-examen.json`** en un editor de texto
2. Copia TODO el contenido (Ctrl+A, luego Ctrl+C)
3. En el menú, haz clic en **"CREAR EXAMEN"**
4. Pega el JSON en el área de texto (Ctrl+V)
5. Haz clic en **"Validar y Guardar"**

### Paso 3: Realizar el Examen

1. Vuelve al menú principal
2. Haz clic en **"RETOMAR EXAMEN"**
3. Selecciona el examen "Examen de Ejemplo - Fundamentos de Programación"
4. ¡Responde las preguntas!

### Funciones Importantes

- 💾 **Guardar Borrador**: Guarda tu progreso manualmente
- 🗑️ **Borrar Borrador**: Reinicia tus respuestas
- ← **Salir**: Vuelve al menú (guarda automáticamente)
- ✓ **Enviar Examen**: Finaliza y ve tus resultados

### ¿Necesitas Crear Tu Propio Examen?

Consulta el archivo **`README-NUEVO.md`** para ver la estructura completa del JSON y cómo crear tus propios exámenes.

---

## 📋 Estructura Mínima del JSON

```json
{
  "title": "Título de tu examen",
  "description": "Descripción breve",
  "sections": {
    "test": {
      "questions": [
        {
          "question": "¿Tu pregunta?",
          "options": ["A", "B", "C", "D"],
          "correctAnswer": 0
        }
      ]
    },
    "theory": {
      "questions": [
        {
          "question": "Pregunta de teoría",
          "modelAnswer": "Respuesta esperada"
        }
      ]
    },
    "cases": {
      "context": "Contexto del caso",
      "questions": [
        {
          "question": "Pregunta del caso",
          "modelAnswer": "Respuesta esperada"
        }
      ]
    }
  }
}
```

---

**¡Disfruta creando y realizando exámenes! 🎓**
