// Sistema de gestión de exámenes con LocalStorage
const STORAGE_KEY = 'exam_system_exams';
const DRAFT_PREFIX = 'exam_draft_';

// Estado actual
let currentScreen = 'main-menu';
let exams = [];

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    loadExams();
    setupEventListeners();
    updateCharCounter();
});

// Cargar exámenes desde LocalStorage
function loadExams() {
    const stored = localStorage.getItem(STORAGE_KEY);
    exams = stored ? JSON.parse(stored) : [];
}

// Guardar exámenes en LocalStorage
function saveExams() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
}

// Generar ID único para examen
function generateExamId() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 9);
    return `exam_${timestamp}_${random}`;
}

// Setup Event Listeners
function setupEventListeners() {
    // Botones del menú principal
    document.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', handleAction);
    });

    // Contador de caracteres del JSON
    const jsonInput = document.getElementById('json-input');
    jsonInput.addEventListener('input', updateCharCounter);

    // Modal
    document.getElementById('modal-cancel').addEventListener('click', hideModal);
}

// Manejar acciones de botones
function handleAction(e) {
    const action = e.currentTarget.getAttribute('data-action');
    
    switch(action) {
        case 'create':
            showScreen('create-screen');
            break;
        case 'resume':
            showResumeScreen();
            break;
        case 'delete':
            showDeleteScreen();
            break;
        case 'back':
            showScreen('main-menu');
            break;
        case 'validate':
            validateAndSaveExam();
            break;
    }
}

// Mostrar pantalla
function showScreen(screenId) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.menu, .screen').forEach(el => {
        el.classList.remove('active');
    });

    // Mostrar la pantalla seleccionada
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
        currentScreen = screenId;
    }
}

// Actualizar contador de caracteres
function updateCharCounter() {
    const jsonInput = document.getElementById('json-input');
    const counter = document.getElementById('json-char-count');
    if (jsonInput && counter) {
        counter.textContent = jsonInput.value.length;
    }
}

// Validar estructura del JSON
function validateExamStructure(examData) {
    const errors = [];

    // Validar propiedades raíz
    if (!examData.title || typeof examData.title !== 'string') {
        errors.push('Falta la propiedad "title" o no es una cadena de texto');
    }

    if (!examData.description || typeof examData.description !== 'string') {
        errors.push('Falta la propiedad "description" o no es una cadena de texto');
    }

    if (!examData.sections || typeof examData.sections !== 'object') {
        errors.push('Falta la propiedad "sections" o no es un objeto');
        return errors; // No continuar si falta sections
    }

    // Validar sección test
    if (!examData.sections.test || !examData.sections.test.questions || !Array.isArray(examData.sections.test.questions)) {
        errors.push('Falta la sección "test" o no tiene un array de "questions"');
    } else {
        examData.sections.test.questions.forEach((q, i) => {
            if (!q.question) errors.push(`Pregunta test ${i+1}: falta "question"`);
            if (!Array.isArray(q.options) || q.options.length < 2) {
                errors.push(`Pregunta test ${i+1}: falta "options" o tiene menos de 2 opciones`);
            }
            if (typeof q.correctAnswer !== 'number') {
                errors.push(`Pregunta test ${i+1}: falta "correctAnswer" o no es un número`);
            }
        });
    }

    // Validar sección theory
    if (!examData.sections.theory || !examData.sections.theory.questions || !Array.isArray(examData.sections.theory.questions)) {
        errors.push('Falta la sección "theory" o no tiene un array de "questions"');
    } else {
        examData.sections.theory.questions.forEach((q, i) => {
            if (!q.question) errors.push(`Pregunta teoría ${i+1}: falta "question"`);
            if (!q.modelAnswer) errors.push(`Pregunta teoría ${i+1}: falta "modelAnswer"`);
        });
    }

    // Validar sección cases
    if (!examData.sections.cases || !examData.sections.cases.questions || !Array.isArray(examData.sections.cases.questions)) {
        errors.push('Falta la sección "cases" o no tiene un array de "questions"');
    } else {
        if (!examData.sections.cases.context) {
            errors.push('Falta "context" en la sección de casos');
        }
        examData.sections.cases.questions.forEach((q, i) => {
            if (!q.question) errors.push(`Pregunta caso ${i+1}: falta "question"`);
            if (!q.modelAnswer) errors.push(`Pregunta caso ${i+1}: falta "modelAnswer"`);
        });
    }

    return errors;
}

// Validar y guardar examen
function validateAndSaveExam() {
    const jsonInput = document.getElementById('json-input');
    const jsonText = jsonInput.value.trim();

    if (!jsonText) {
        showNotification('Por favor, ingresa el JSON del examen', 'error');
        return;
    }

    try {
        // Parsear JSON
        const examData = JSON.parse(jsonText);

        // Validar estructura
        const errors = validateExamStructure(examData);

        if (errors.length > 0) {
            showModal('⚠️ Errores de Validación', 
                `Se encontraron los siguientes errores:\n\n${errors.join('\n')}`,
                null
            );
            return;
        }

        // Generar ID y metadata
        const examId = generateExamId();
        const exam = {
            id: examId,
            data: examData,
            createdAt: new Date().toISOString(),
            title: examData.title,
            description: examData.description
        };

        // Guardar examen
        exams.push(exam);
        saveExams();

        // Limpiar input
        jsonInput.value = '';
        updateCharCounter();

        // Mostrar confirmación
        showNotification(`✓ Examen "${examData.title}" guardado correctamente`);

        // Volver al menú después de 2 segundos
        setTimeout(() => {
            showScreen('main-menu');
        }, 2000);

    } catch (error) {
        showNotification('Error: El JSON no es válido. ' + error.message, 'error');
    }
}

// Mostrar pantalla de retomar examen
function showResumeScreen() {
    const examList = document.getElementById('exam-list');
    examList.innerHTML = '';

    if (exams.length === 0) {
        examList.innerHTML = `
            <div class="empty-state">
                <div class="icon">📚</div>
                <p>No hay exámenes guardados</p>
            </div>
        `;
    } else {
        exams.forEach(exam => {
            const examItem = createExamItem(exam, 'resume');
            examList.appendChild(examItem);
        });
    }

    showScreen('resume-screen');
}

// Mostrar pantalla de borrar examen
function showDeleteScreen() {
    const examList = document.getElementById('delete-exam-list');
    examList.innerHTML = '';

    if (exams.length === 0) {
        examList.innerHTML = `
            <div class="empty-state">
                <div class="icon">🗑️</div>
                <p>No hay exámenes para borrar</p>
            </div>
        `;
    } else {
        exams.forEach(exam => {
            const examItem = createExamItem(exam, 'delete');
            examList.appendChild(examItem);
        });
    }

    showScreen('delete-screen');
}

// Crear elemento de examen
function createExamItem(exam, mode) {
    const div = document.createElement('div');
    div.className = 'exam-item' + (mode === 'delete' ? ' delete-mode' : '');
    
    const date = new Date(exam.createdAt);
    const formattedDate = date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Verificar si hay borrador guardado
    const hasDraft = localStorage.getItem(DRAFT_PREFIX + exam.id) !== null;
    const draftBadge = hasDraft ? '<span style="background: #ffc107; color: #333; padding: 3px 8px; border-radius: 5px; font-size: 0.8em; margin-left: 10px;">📝 Con borrador</span>' : '';

    div.innerHTML = `
        <h3>${exam.title}${draftBadge}</h3>
        <p>${exam.description}</p>
        <div class="exam-meta">
            <span>📅 ${formattedDate}</span>
            <span class="exam-id">${exam.id}</span>
        </div>
    `;

    div.addEventListener('click', () => {
        if (mode === 'resume') {
            startExam(exam.id);
        } else if (mode === 'delete') {
            confirmDeleteExam(exam.id, exam.title);
        }
    });

    return div;
}

// Iniciar examen
function startExam(examId) {
    const exam = exams.find(e => e.id === examId);
    if (!exam) {
        showNotification('Error: Examen no encontrado', 'error');
        return;
    }

    // Guardar el examen actual en sessionStorage para que exam.html lo use
    sessionStorage.setItem('currentExam', JSON.stringify(exam));
    
    // Redirigir a la página del examen
    window.location.href = './exam.html';
}

// Confirmar borrado de examen
function confirmDeleteExam(examId, title) {
    showModal(
        '🗑️ Confirmar Borrado',
        `¿Estás seguro de que deseas eliminar el examen "${title}"?\n\nEsta acción no se puede deshacer.`,
        () => deleteExam(examId)
    );
}

// Borrar examen
function deleteExam(examId) {
    // Eliminar examen del array
    exams = exams.filter(e => e.id !== examId);
    saveExams();

    // Eliminar borrador asociado si existe
    localStorage.removeItem(DRAFT_PREFIX + examId);

    hideModal();
    showNotification('✓ Examen eliminado correctamente');

    // Recargar la lista
    showDeleteScreen();
}

// Mostrar modal
function showModal(title, message, onConfirm) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    
    const confirmBtn = document.getElementById('modal-confirm');
    
    if (onConfirm) {
        confirmBtn.style.display = 'inline-flex';
        confirmBtn.onclick = onConfirm;
    } else {
        confirmBtn.style.display = 'none';
    }
    
    document.getElementById('modal').classList.add('active');
}

// Ocultar modal
function hideModal() {
    document.getElementById('modal').classList.remove('active');
}

// Mostrar notificación
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = 'notification active';
    
    if (type === 'error') {
        notification.classList.add('error');
    } else if (type === 'warning') {
        notification.classList.add('warning');
    }

    setTimeout(() => {
        notification.classList.remove('active');
    }, 4000);
}
