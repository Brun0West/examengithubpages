// Estado global de la aplicación
let examData = null;
let currentExam = null;
let userAnswers = {
    test: {},
    theory: {},
    cases: {}
};
let startTime = null;
let timerInterval = null;

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    loadExam();
    setupEventListeners();
    startTimer();
    loadDraft();
});

// Cargar el examen desde sessionStorage
function loadExam() {
    try {
        const examStr = sessionStorage.getItem('currentExam');
        
        if (!examStr) {
            document.getElementById('exam-content').innerHTML = 
                '<div class="loading">No hay examen seleccionado. <a href="./index.html">Volver al menú</a></div>';
            return;
        }

        currentExam = JSON.parse(examStr);
        examData = currentExam.data;
        renderExam();
    } catch (error) {
        console.error('Error cargando el examen:', error);
        document.getElementById('exam-content').innerHTML = 
            '<div class="loading">Error al cargar el examen. <a href="./index.html">Volver al menú</a></div>';
    }
}

// Renderizar el examen completo
function renderExam() {
    if (!examData) return;

    document.getElementById('exam-title').textContent = examData.title;
    document.getElementById('exam-description').textContent = examData.description;

    renderTestQuestions();
    renderTheoryQuestions();
    renderCaseQuestions();
}

// Renderizar preguntas tipo test
function renderTestQuestions() {
    const container = document.getElementById('test-questions');
    container.innerHTML = '';

    examData.sections.test.questions.forEach((question, index) => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        
        const optionsHTML = question.options.map((option, optIndex) => `
            <label class="option" data-option="${optIndex}">
                <input type="radio" 
                       name="test-q${index}" 
                       value="${optIndex}"
                       ${userAnswers.test[index] === optIndex ? 'checked' : ''}>
                <span>${option}</span>
            </label>
        `).join('');

        questionCard.innerHTML = `
            <div class="question-header">
                <span class="question-number">Pregunta ${index + 1}</span>
            </div>
            <div class="question-text">${question.question}</div>
            <div class="options">
                ${optionsHTML}
            </div>
        `;

        // Event listeners para las opciones
        const options = questionCard.querySelectorAll('.option');
        options.forEach(option => {
            option.addEventListener('click', (e) => {
                if (e.target.tagName !== 'INPUT') {
                    const radio = option.querySelector('input[type="radio"]');
                    radio.checked = true;
                }
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                
                const selectedValue = parseInt(option.dataset.option);
                userAnswers.test[index] = selectedValue;
                updateProgress();
                saveDraft();
            });
        });

        // Marcar opción ya seleccionada
        if (userAnswers.test[index] !== undefined) {
            const selectedOption = questionCard.querySelector(`[data-option="${userAnswers.test[index]}"]`);
            if (selectedOption) {
                selectedOption.classList.add('selected');
            }
        }

        container.appendChild(questionCard);
    });
}

// Renderizar preguntas de teoría
function renderTheoryQuestions() {
    const container = document.getElementById('theory-questions');
    container.innerHTML = '';

    examData.sections.theory.questions.forEach((question, index) => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        
        questionCard.innerHTML = `
            <div class="question-header">
                <span class="question-number">Pregunta ${index + 1}</span>
            </div>
            <div class="question-text">${question.question}</div>
            <textarea class="textarea-answer" 
                      id="theory-${index}" 
                      placeholder="Escribe tu respuesta aquí..."
                      data-index="${index}">${userAnswers.theory[index] || ''}</textarea>
            <div class="char-counter">
                <span id="counter-theory-${index}">0</span> caracteres
            </div>
        `;

        const textarea = questionCard.querySelector('textarea');
        const counter = questionCard.querySelector(`#counter-theory-${index}`);
        
        // Actualizar contador inicial
        counter.textContent = textarea.value.length;

        textarea.addEventListener('input', (e) => {
            userAnswers.theory[index] = e.target.value;
            counter.textContent = e.target.value.length;
            updateProgress();
            saveDraft();
        });

        container.appendChild(questionCard);
    });
}

// Renderizar preguntas de casos
function renderCaseQuestions() {
    const contextContainer = document.getElementById('case-context');
    const questionsContainer = document.getElementById('case-questions');
    
    // Renderizar contexto del caso
    contextContainer.innerHTML = `
        <div class="case-context">
            <h3>📋 Contexto del Caso de Estudio</h3>
            <p>${examData.sections.cases.context}</p>
        </div>
    `;

    questionsContainer.innerHTML = '';

    examData.sections.cases.questions.forEach((question, index) => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        
        questionCard.innerHTML = `
            <div class="question-header">
                <span class="question-number">Pregunta ${index + 1}</span>
            </div>
            <div class="question-text">${question.question}</div>
            <textarea class="textarea-answer" 
                      id="case-${index}" 
                      placeholder="Escribe tu respuesta aquí..."
                      data-index="${index}">${userAnswers.cases[index] || ''}</textarea>
            <div class="char-counter">
                <span id="counter-case-${index}">0</span> caracteres
            </div>
        `;

        const textarea = questionCard.querySelector('textarea');
        const counter = questionCard.querySelector(`#counter-case-${index}`);
        
        // Actualizar contador inicial
        counter.textContent = textarea.value.length;

        textarea.addEventListener('input', (e) => {
            userAnswers.cases[index] = e.target.value;
            counter.textContent = e.target.value.length;
            updateProgress();
            saveDraft();
        });

        questionsContainer.appendChild(questionCard);
    });
}

// Configurar event listeners
function setupEventListeners() {
    // Tabs
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', () => {
            const section = button.dataset.section;
            switchSection(section);
        });
    });

    // Botones de acción
    document.getElementById('exit-exam').addEventListener('click', () => {
        showExitModal();
    });

    document.getElementById('save-draft').addEventListener('click', () => {
        saveDraft();
        showNotification('💾 Borrador guardado correctamente');
    });

    document.getElementById('clear-draft').addEventListener('click', () => {
        showClearDraftModal();
    });

    document.getElementById('submit-exam').addEventListener('click', () => {
        showConfirmModal();
    });

    // Modal
    document.getElementById('modal-cancel').addEventListener('click', hideModal);
    // El evento de modal-confirm se configura dinámicamente en cada modal
    
    // Cerrar resultados
    document.getElementById('close-results').addEventListener('click', () => {
        document.getElementById('results-modal').classList.remove('active');
    });

    // Volver al menú desde resultados
    document.getElementById('back-to-menu').addEventListener('click', () => {
        window.location.href = './index.html';
    });
}

// Cambiar de sección
function switchSection(section) {
    // Actualizar tabs
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).classList.add('active');

    // Actualizar secciones
    document.querySelectorAll('.exam-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-section`).classList.add('active');
}

// Timer
function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const hours = Math.floor(elapsed / 3600);
    const minutes = Math.floor((elapsed % 3600) / 60);
    const seconds = elapsed % 60;

    document.getElementById('time-display').textContent = 
        `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function pad(num) {
    return num.toString().padStart(2, '0');
}

// Actualizar progreso
function updateProgress() {
    const totalQuestions = 
        examData.sections.test.questions.length +
        examData.sections.theory.questions.length +
        examData.sections.cases.questions.length;

    const answeredQuestions = 
        Object.keys(userAnswers.test).length +
        Object.keys(userAnswers.theory).filter(key => userAnswers.theory[key].trim()).length +
        Object.keys(userAnswers.cases).filter(key => userAnswers.cases[key].trim()).length;

    const progress = Math.round((answeredQuestions / totalQuestions) * 100);
    
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = `${progress}%`;
}

// Guardar borrador
function saveDraft() {
    if (!currentExam) return;
    
    const draft = {
        answers: userAnswers,
        timestamp: Date.now(),
        timeElapsed: document.getElementById('time-display').textContent
    };
    localStorage.setItem('exam_draft_' + currentExam.id, JSON.stringify(draft));
}

// Borrar borrador
function clearDraft() {
    if (!currentExam) return;
    
    localStorage.removeItem('exam_draft_' + currentExam.id);
    userAnswers = {
        test: {},
        theory: {},
        cases: {}
    };
    updateProgress();
    if (examData) {
        renderExam();
    }
}

// Cargar borrador
function loadDraft() {
    if (!currentExam) return;
    
    const draft = localStorage.getItem('exam_draft_' + currentExam.id);
    if (draft) {
        const parsed = JSON.parse(draft);
        userAnswers = parsed.answers;
        updateProgress();
    }
}

// Modal de confirmación para enviar examen
function showConfirmModal() {
    const unanswered = getUnansweredCount();
    const message = unanswered > 0 
        ? `Tienes ${unanswered} pregunta(s) sin responder. ¿Estás seguro de que deseas enviar el examen?`
        : '¿Estás seguro de que deseas enviar el examen? Esta acción no se puede deshacer.';

    document.getElementById('modal-title').textContent = '⚠️ Confirmar Envío';
    document.getElementById('modal-message').textContent = message;
    
    // Configurar el botón de confirmar para enviar el examen
    const confirmBtn = document.getElementById('modal-confirm');
    confirmBtn.onclick = submitExam;
    
    document.getElementById('modal').classList.add('active');
}

// Modal de confirmación para salir
function showExitModal() {
    document.getElementById('modal-title').textContent = '⚠️ Salir del Examen';
    document.getElementById('modal-message').textContent = '¿Estás seguro de que deseas salir? Tu progreso se guardará automáticamente.';
    
    // Configurar el botón de confirmar para salir
    const confirmBtn = document.getElementById('modal-confirm');
    confirmBtn.onclick = () => {
        saveDraft();
        window.location.href = './index.html';
    };
    
    document.getElementById('modal').classList.add('active');
}

// Modal de confirmación para borrar borrador
function showClearDraftModal() {
    document.getElementById('modal-title').textContent = '🗑️ Borrar Borrador';
    document.getElementById('modal-message').textContent = '¿Estás seguro de que deseas borrar el borrador guardado? Se perderán todas las respuestas guardadas.';
    
    // Configurar el botón de confirmar para borrar el borrador
    const confirmBtn = document.getElementById('modal-confirm');
    confirmBtn.onclick = () => {
        clearDraft();
        hideModal();
        showNotification('🗑️ Borrador eliminado correctamente');
    };
    
    document.getElementById('modal').classList.add('active');
}

function hideModal() {
    document.getElementById('modal').classList.remove('active');
}

function getUnansweredCount() {
    const totalQuestions = 
        examData.sections.test.questions.length +
        examData.sections.theory.questions.length +
        examData.sections.cases.questions.length;

    const answeredQuestions = 
        Object.keys(userAnswers.test).length +
        Object.keys(userAnswers.theory).filter(key => userAnswers.theory[key].trim()).length +
        Object.keys(userAnswers.cases).filter(key => userAnswers.cases[key].trim()).length;

    return totalQuestions - answeredQuestions;
}

// Enviar examen
function submitExam() {
    hideModal();
    clearInterval(timerInterval);

    const results = calculateResults();
    showResults(results);
    
    // Limpiar borrador específico de este examen
    if (currentExam) {
        localStorage.removeItem('exam_draft_' + currentExam.id);
    }
}

// Calcular resultados
function calculateResults() {
    let testScore = 0;
    let testTotal = examData.sections.test.questions.length;
    let testDetails = [];

    // Evaluar preguntas tipo test
    examData.sections.test.questions.forEach((question, index) => {
        const userAnswer = userAnswers.test[index];
        const correctAnswer = question.correctAnswer;
        const isCorrect = userAnswer === correctAnswer;
        
        if (isCorrect) testScore++;

        testDetails.push({
            question: question.question,
            userAnswer: userAnswer !== undefined ? question.options[userAnswer] : 'Sin responder',
            correctAnswer: question.options[correctAnswer],
            isCorrect: isCorrect
        });
    });

    // Para teoría y casos, solo guardamos las respuestas (evaluación manual)
    const theoryDetails = examData.sections.theory.questions.map((question, index) => ({
        question: question.question,
        userAnswer: userAnswers.theory[index] || 'Sin responder',
        modelAnswer: question.modelAnswer
    }));

    const caseDetails = examData.sections.cases.questions.map((question, index) => ({
        question: question.question,
        userAnswer: userAnswers.cases[index] || 'Sin responder',
        modelAnswer: question.modelAnswer
    }));

    return {
        test: {
            score: testScore,
            total: testTotal,
            percentage: Math.round((testScore / testTotal) * 100),
            details: testDetails
        },
        theory: {
            details: theoryDetails
        },
        cases: {
            details: caseDetails
        },
        timeSpent: document.getElementById('time-display').textContent
    };
}

// Mostrar resultados
function showResults(results) {
    const summaryHTML = `
        <div class="score-display">${results.test.score}/${results.test.total}</div>
        <div class="section-score">
            <span>Preguntas Tipo Test:</span>
            <span>${results.test.score}/${results.test.total} (${results.test.percentage}%)</span>
        </div>
        <div class="section-score">
            <span>Tiempo transcurrido:</span>
            <span>${results.timeSpent}</span>
        </div>
        <p style="margin-top: 15px; text-align: center;">
            Las secciones de Teoría y Casos requieren evaluación manual por el profesor.
        </p>
    `;

    let detailsHTML = '<div class="result-section"><h3>📝 Preguntas Tipo Test</h3>';
    results.test.details.forEach((detail, index) => {
        detailsHTML += `
            <div class="result-question ${detail.isCorrect ? 'correct' : 'incorrect'}">
                <strong>Pregunta ${index + 1}:</strong> ${detail.question}
                <div class="answer-comparison">
                    <div><span class="label">Tu respuesta:</span> 
                         <span class="${detail.isCorrect ? 'correct-answer' : 'your-answer'}">${detail.userAnswer}</span>
                    </div>
                    ${!detail.isCorrect ? `
                    <div><span class="label">Respuesta correcta:</span> 
                         <span class="correct-answer">${detail.correctAnswer}</span>
                    </div>` : ''}
                </div>
            </div>
        `;
    });
    detailsHTML += '</div>';

    // Teoría
    detailsHTML += '<div class="result-section"><h3>📚 Preguntas de Teoría (Requiere evaluación manual)</h3>';
    results.theory.details.forEach((detail, index) => {
        detailsHTML += `
            <div class="result-question partial">
                <strong>Pregunta ${index + 1}:</strong> ${detail.question}
                <div class="answer-comparison">
                    <div><span class="label">Tu respuesta:</span> ${detail.userAnswer}</div>
                    <div style="margin-top: 10px;"><span class="label">Respuesta modelo:</span> ${detail.modelAnswer}</div>
                </div>
            </div>
        `;
    });
    detailsHTML += '</div>';

    // Casos
    detailsHTML += '<div class="result-section"><h3>💼 Preguntas de Casos (Requiere evaluación manual)</h3>';
    results.cases.details.forEach((detail, index) => {
        detailsHTML += `
            <div class="result-question partial">
                <strong>Pregunta ${index + 1}:</strong> ${detail.question}
                <div class="answer-comparison">
                    <div><span class="label">Tu respuesta:</span> ${detail.userAnswer}</div>
                    <div style="margin-top: 10px;"><span class="label">Respuesta modelo:</span> ${detail.modelAnswer}</div>
                </div>
            </div>
        `;
    });
    detailsHTML += '</div>';

    document.getElementById('results-summary').innerHTML = summaryHTML;
    document.getElementById('results-details').innerHTML = detailsHTML;
    document.getElementById('results-modal').classList.add('active');
}

// Notificación simple
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
