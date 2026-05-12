// assets/js/herramientas.js

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. CALCULADORA DE HUELLA DE CARBONO
       ========================================================================== */
    const calcForm = document.getElementById('calc-form');
    const calcResult = document.getElementById('calc-result');
    const calcLevelTitle = document.getElementById('calc-level-title');
    const calcMainText = document.getElementById('calc-main-text');
    const calcMotivation = document.getElementById('calc-motivation');
    const calcRecommendations = document.getElementById('calc-recommendations');

    if (calcForm) {
        calcForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let totalScore = 0;
            
            // Loop through q1 to q13 and add up values
            for(let i = 1; i <= 13; i++) {
                const el = document.getElementById(`calc-q${i}`);
                if (el && el.value) {
                    totalScore += parseInt(el.value);
                }
            }

            // Show results
            calcResult.classList.remove('hidden');
            
            // Clear previous recommendations
            calcRecommendations.innerHTML = '';

            // Thresholds:
            // Max possible score is around 50 (if all max values selected). 
            // Min is around 13.
            if (totalScore <= 24) {
                // Huella de Carbono BAJA (Excelente)
                calcLevelTitle.innerHTML = '🌱 ¡Excelente! Tu huella de carbono es Baja';
                calcLevelTitle.className = 'text-xl font-bold mb-4 border-b pb-2 text-green-700 border-green-200';
                calcMainText.textContent = 'Felicitaciones. Tu hogar en Álamos está generando una huella de carbono baja comparada con el promedio de hogares en Engativá. Esto significa que ya estás contribuyendo de forma importante a cuidar el aire de nuestro barrio y a combatir el cambio climático.';
                calcMotivation.textContent = 'Cada acción cuenta. Siguiendo así, estás siendo un ejemplo para tu familia y vecinos.';
                
                const recs = [
                    'Comparte tus buenos hábitos con tus vecinos.',
                    'Intenta implementar una huerta casera o compostaje si aún no lo haces.',
                    '¡Sigue así! Eres parte de la solución.'
                ];
                recs.forEach(rec => {
                    const li = document.createElement('li');
                    li.textContent = rec;
                    calcRecommendations.appendChild(li);
                });
                
            } else if (totalScore <= 36) {
                // Huella de Carbono MEDIA (Promedio / Bueno)
                calcLevelTitle.innerHTML = '🌿 Tu huella de carbono es Media';
                calcLevelTitle.className = 'text-xl font-bold mb-4 border-b pb-2 text-yellow-600 border-yellow-200';
                calcMainText.textContent = 'Tu hogar tiene una huella de carbono promedio. Estás en un buen punto, pero todavía hay espacio para mejorar y reducir emisiones, especialmente en temas como el uso de energía, residuos o transporte.';
                calcMotivation.textContent = 'Con pequeños cambios desde casa puedes bajar significativamente tu huella y ahorrar dinero en los recibos de servicios públicos.';
                
                const recs = [
                    'Separa mejor los residuos y comienza a compostar.',
                    'Reduce el tiempo de las duchas y apaga aparatos que no estés usando.',
                    'Usa más el SITP o la bicicleta para trayectos cortos.'
                ];
                recs.forEach(rec => {
                    const li = document.createElement('li');
                    li.textContent = rec;
                    calcRecommendations.appendChild(li);
                });

            } else {
                // Huella de Carbono ALTA (Necesita mejorar)
                calcLevelTitle.innerHTML = '🔴 Tu huella de carbono es Alta';
                calcLevelTitle.className = 'text-xl font-bold mb-4 border-b pb-2 text-red-600 border-red-200';
                calcMainText.textContent = 'Tu hogar actualmente genera una huella de carbono alta. Esto es común en muchos hogares del barrio, principalmente por el uso de energía, transporte y manejo de residuos. La buena noticia es que puedes reducirla significativamente con cambios sencillos.';
                calcMotivation.textContent = 'No te preocupes, cada persona y cada familia puede mejorar. Tú tienes el poder de cambiar las cosas en tu hogar y ayudar a que Álamos sea más limpio.';
                
                const recs = [
                    'Separa los residuos y lleva los reciclables a los puntos UAESP cercanos.',
                    'Revisa el uso de luces, nevera y duchas largas.',
                    'Intenta usar más el transporte público o caminar distancias cortas.',
                    'Reduce el consumo de carne roja y el desperdicio de comida.'
                ];
                recs.forEach(rec => {
                    const li = document.createElement('li');
                    li.textContent = rec;
                    calcRecommendations.appendChild(li);
                });
            }
            
            // Scroll to results
            calcResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }


    /* ==========================================================================
       2. QUIZ DE SOSTENIBILIDAD
       ========================================================================== */
    const quizOptions = document.querySelectorAll('.quiz-option input[type="radio"]');
    const quizNextBtn = document.getElementById('quiz-next-btn');
    const quizSteps = document.querySelectorAll('.quiz-step');
    const quizProgress = document.getElementById('quiz-progress');
    const quizContainer = document.getElementById('quiz-container');
    const quizResult = document.getElementById('quiz-result');
    const quizScoreText = document.getElementById('quiz-score');
    const quizFeedback = document.getElementById('quiz-feedback');
    const quizRetryBtn = document.getElementById('quiz-retry-btn');

    let currentStep = 1;
    let score = 0;
    let isShowingExplanation = false;

    // Handle Option Selection
    quizOptions.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (isShowingExplanation) return;
            
            // Remove styling from all options in this step
            const parentStep = e.target.closest('.quiz-step');
            const labels = parentStep.querySelectorAll('.quiz-option');
            labels.forEach(label => {
                label.classList.remove('border-p1-dark', 'bg-p1-light', 'shadow-md');
            });
            
            // Add styling to selected option
            const selectedLabel = e.target.closest('.quiz-option');
            selectedLabel.classList.add('border-p1-dark', 'bg-p1-light', 'shadow-md');
            
            // Enable next button
            quizNextBtn.disabled = false;
        });
    });

    // Handle Next Button
    if (quizNextBtn) {
        quizNextBtn.addEventListener('click', () => {
            const currentQuestion = document.querySelector(`.quiz-step[data-step="${currentStep}"]`);
            
            if (!isShowingExplanation) {
                // We are checking the answer
                const selected = currentQuestion.querySelector('input[type="radio"]:checked');
                
                if (selected) {
                    if (selected.value === 'correct') {
                        score++;
                        selected.closest('.quiz-option').classList.add('border-green-500', 'bg-green-50');
                    } else {
                        selected.closest('.quiz-option').classList.add('border-red-500', 'bg-red-50');
                        const correct = currentQuestion.querySelector('input[value="correct"]');
                        correct.closest('.quiz-option').classList.add('border-green-500', 'bg-green-50');
                    }
                    
                    // Show explanation
                    const explanation = currentQuestion.querySelector('.quiz-explanation');
                    if (explanation) {
                        explanation.classList.remove('hidden');
                    }
                    
                    isShowingExplanation = true;
                    quizNextBtn.textContent = 'Siguiente';
                    
                    // Disable inputs for this step
                    const inputs = currentQuestion.querySelectorAll('input[type="radio"]');
                    inputs.forEach(inp => inp.disabled = true);
                }
            } else {
                // Moving to next step
                currentQuestion.classList.remove('active');
                currentQuestion.classList.add('hidden');

                currentStep++;
                isShowingExplanation = false;

                // If more questions
                if (currentStep <= quizSteps.length) {
                    const nextQuestion = document.querySelector(`.quiz-step[data-step="${currentStep}"]`);
                    nextQuestion.classList.remove('hidden');
                    nextQuestion.classList.add('active');
                    
                    quizProgress.textContent = `Pregunta ${currentStep} de ${quizSteps.length}`;
                    quizNextBtn.disabled = true; // wait for selection
                    quizNextBtn.textContent = 'Revisar'; // reset text
                } else {
                    // Show results
                    quizContainer.classList.add('hidden');
                    quizResult.classList.remove('hidden');
                    
                    quizScoreText.textContent = score;
                    
                    if (score === quizSteps.length) {
                        quizFeedback.textContent = "¡Perfecto! Eres un experto en sostenibilidad local. ¡Comparte tu conocimiento con tus vecinos!";
                    } else if (score >= quizSteps.length - 2) {
                        quizFeedback.textContent = "¡Muy bien! Tienes buenos conocimientos, solo falta un pequeño ajuste en tus hábitos.";
                    } else {
                        quizFeedback.textContent = "Te recomendamos revisar la sección 'Qué Hacer' para aprender más sobre cómo ayudar al medio ambiente en Álamos.";
                    }
                }
            }
        });
    }

    // Handle Retry
    if (quizRetryBtn) {
        quizRetryBtn.addEventListener('click', () => {
            currentStep = 1;
            score = 0;
            isShowingExplanation = false;
            
            // Reset options and explanations
            quizSteps.forEach(step => {
                const explanation = step.querySelector('.quiz-explanation');
                if (explanation) explanation.classList.add('hidden');
                
                const labels = step.querySelectorAll('.quiz-option');
                labels.forEach(label => {
                    label.classList.remove('border-p1-dark', 'bg-p1-light', 'shadow-md', 'border-green-500', 'bg-green-50', 'border-red-500', 'bg-red-50');
                    const input = label.querySelector('input');
                    if (input) {
                        input.checked = false;
                        input.disabled = false;
                    }
                });
            });

            quizResult.classList.add('hidden');
            quizContainer.classList.remove('hidden');
            
            quizSteps.forEach(step => step.classList.add('hidden'));
            document.querySelector('.quiz-step[data-step="1"]').classList.remove('hidden');
            
            quizProgress.textContent = `Pregunta 1 de ${quizSteps.length}`;
            quizNextBtn.textContent = 'Revisar';
            quizNextBtn.disabled = true;
        });
    }

    /* ==========================================================================
       3. FORMULARIO DE COMPROMISOS (PLEDGE) - CON SUPABASE
       ========================================================================== */
    const supabaseUrl = 'https://ltzetzilhjfynviarndn.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0emV0emlsaGpmeW52aWFybmRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzNTMyOTgsImV4cCI6MjA5MzkyOTI5OH0.CXUAKbG2ivROJe5CKuCKpS10TUqK5LWDFW884ICMVoM';
    
    // Initialize Supabase client if library is loaded
    let supabase = null;
    if (window.supabase) {
        supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
    }

    const pledgeForm = document.getElementById('pledge-form');
    const pledgeSuccess = document.getElementById('pledge-success');
    const pledgeCounter = document.getElementById('pledge-counter');

    // Load initial count
    if (supabase && pledgeCounter) {
        async function fetchCount() {
            try {
                const { count, error } = await supabase
                    .from('compromisos')
                    .select('*', { count: 'exact', head: true });
                
                if (!error && count !== null) {
                    pledgeCounter.textContent = count;
                } else {
                    pledgeCounter.textContent = '0';
                }
            } catch (err) {
                console.error("Error al cargar contador:", err);
                pledgeCounter.textContent = '0';
            }
        }
        fetchCount();
    }

    if (pledgeForm) {
        const consentModal = document.getElementById('consent-modal');
        const closeConsentBtn = document.getElementById('close-consent');
        const cancelConsentBtn = document.getElementById('cancel-consent');
        const acceptConsentBtn = document.getElementById('accept-consent');

        pledgeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Populate modal data
            const name = document.getElementById('pledge-name').value;
            const cedula = document.getElementById('pledge-cedula').value;
            
            document.getElementById('consent-user-name').textContent = name || '[Nombre]';
            document.getElementById('consent-user-cc').textContent = cedula || '(No proporcionada)';
            
            // Show modal
            consentModal.classList.remove('hidden');
        });

        const closeConsent = () => {
            consentModal.classList.add('hidden');
        };

        if (closeConsentBtn) closeConsentBtn.addEventListener('click', closeConsent);
        if (cancelConsentBtn) cancelConsentBtn.addEventListener('click', closeConsent);

        if (acceptConsentBtn) {
            acceptConsentBtn.addEventListener('click', async () => {
                closeConsent();
                
                const name = document.getElementById('pledge-name').value;
                const cedula = document.getElementById('pledge-cedula').value || null;
                const accion = document.getElementById('pledge-action').value;
                
                const btn = pledgeForm.querySelector('button[type="submit"]');
                const originalText = btn.textContent;
                btn.textContent = 'Enviando...';
                btn.disabled = true;

                if (supabase) {
                    try {
                        const { error } = await supabase
                            .from('compromisos')
                            .insert([
                                { nombre: name, cedula: cedula, accion: accion, consentimiento_aceptado: true }
                            ]);

                        if (error) throw error;

                        // Ocultar form, mostrar éxito
                        pledgeForm.classList.add('hidden');
                        pledgeSuccess.classList.remove('hidden');
                        
                        // Incrementar contador visualmente
                        const currentCount = parseInt(pledgeCounter.textContent) || 0;
                        pledgeCounter.textContent = currentCount + 1;
                        
                        // Animar contador
                        pledgeCounter.classList.add('text-p1-accent', 'scale-110');
                        setTimeout(() => {
                            pledgeCounter.classList.remove('text-p1-accent', 'scale-110');
                            pledgeCounter.classList.add('transition-all', 'duration-300');
                        }, 300);

                    } catch (err) {
                        console.error("Error al enviar compromiso:", err);
                        alert("Hubo un error al enviar tu compromiso. Por favor, intenta de nuevo.");
                        btn.textContent = originalText;
                        btn.disabled = false;
                    }
                } else {
                    alert("Error: No se pudo conectar a la base de datos.");
                    btn.textContent = originalText;
                    btn.disabled = false;
                }
            });
        }
    }

});
