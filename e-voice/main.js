import { RealtimeAgent } from '@openai/agents/realtime';

// La API key se obtiene de las variables de entorno
// En Vite, las variables de entorno del cliente deben comenzar con VITE_
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
    console.error('VITE_OPENAI_API_KEY no está configurada. Por favor, configura la variable de entorno.');
}

const voiceCircle = document.getElementById('voiceCircle');
const micButton = document.getElementById('micButton');
const status = document.getElementById('status');
let agent = null;
let isListening = false;

// Crear el agente de voz
async function createAgent() {
    try {
        agent = new RealtimeAgent({
            name: 'Asistente de Voz',
            instructions: `Eres un asistente de voz amigable y conversacional. 
            Responde de manera natural y clara. Mantén las respuestas concisas pero útiles.`,
            apiKey: OPENAI_API_KEY,
            model: 'gpt-4o-realtime-preview',
        });

        // Escuchar eventos cuando el agente habla
        agent.on('conversation.item.output_audio.delta', () => {
            if (!voiceCircle.classList.contains('speaking')) {
                voiceCircle.classList.add('speaking');
            }
            status.textContent = 'La IA está hablando...';
        });

        agent.on('conversation.item.completed', () => {
            voiceCircle.classList.remove('speaking');
            status.textContent = 'Listo para escuchar';
        });

        agent.on('error', (error) => {
            console.error('Error del agente:', error);
            status.textContent = 'Error: ' + (error.message || 'Error desconocido');
            voiceCircle.classList.remove('speaking');
        });

        status.textContent = 'Agente creado';
    } catch (error) {
        console.error('Error al crear el agente:', error);
        status.textContent = 'Error al crear el agente: ' + error.message;
    }
}

// Activar/desactivar micrófono
micButton.addEventListener('click', async () => {
    if (!agent) {
        status.textContent = 'Inicializando...';
        await createAgent();
    }

    if (!isListening) {
        try {
            status.textContent = 'Conectando...';
            await agent.connect();
            isListening = true;
            micButton.classList.add('active');
            micButton.querySelector('.mic-text').textContent = 'Desactivar micrófono';
            status.textContent = 'Escuchando...';
        } catch (error) {
            console.error('Error al conectar:', error);
            status.textContent = 'Error al conectar: ' + error.message;
            isListening = false;
        }
    } else {
        try {
            await agent.disconnect();
            isListening = false;
            micButton.classList.remove('active');
            micButton.querySelector('.mic-text').textContent = 'Activar micrófono';
            voiceCircle.classList.remove('speaking');
            status.textContent = 'Desconectado';
        } catch (error) {
            console.error('Error al desconectar:', error);
            status.textContent = 'Error al desconectar: ' + error.message;
        }
    }
});

// Inicializar cuando la página carga
window.addEventListener('load', () => {
    status.textContent = 'Listo para escuchar';
});
