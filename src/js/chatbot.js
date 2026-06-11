/* ==============================================
   Chatbot — UI Logic & Gemini API Integration
   ============================================== */

import { GEMINI_API_KEY, GEMINI_MODEL, SYSTEM_PROMPT, WELCOME_MESSAGE } from './chatbot-config.js';

export function initChatbot() {
  const toggle = document.getElementById('chatbot-toggle');
  const closeBtn = document.getElementById('chatbot-close');
  const window_ = document.getElementById('chatbot-window');
  const messagesContainer = document.getElementById('chatbot-messages');
  const input = document.getElementById('chatbot-input');
  const sendBtn = document.getElementById('chatbot-send');
  const quickRepliesContainer = document.getElementById('chatbot-quick-replies');

  if (!toggle || !window_) return;

  let isOpen = false;
  let chatHistory = [];
  let isLoading = false;

  // ── Toggle Chat ──
  function toggleChat() {
    isOpen = !isOpen;
    toggle.classList.toggle('active', isOpen);
    window_.classList.toggle('open', isOpen);

    if (isOpen && messagesContainer.children.length === 0) {
      addMessage('bot', WELCOME_MESSAGE);
    }

    if (isOpen) {
      setTimeout(() => input.focus(), 300);
    }
  }

  toggle.addEventListener('click', toggleChat);

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      isOpen = false;
      toggle.classList.remove('active');
      window_.classList.remove('open');
    });
  }

  // ── Send Message ──
  function sendMessage(text) {
    if (!text.trim() || isLoading) return;

    const userMsg = text.trim();
    addMessage('user', userMsg);
    input.value = '';

    // Hide quick replies after first message
    if (quickRepliesContainer) {
      quickRepliesContainer.style.display = 'none';
    }

    chatHistory.push({ role: 'user', parts: [{ text: userMsg }] });

    showTypingIndicator();
    fetchGeminiResponse(userMsg);
  }

  sendBtn.addEventListener('click', () => sendMessage(input.value));

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input.value);
    }
  });

  // ── Quick Replies ──
  const quickBtns = document.querySelectorAll('.quick-reply');
  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = btn.dataset.message;
      if (msg) sendMessage(msg);
    });
  });

  // ── Add Message to DOM ──
  function addMessage(role, text) {
    const msgEl = document.createElement('div');
    msgEl.classList.add('chat-message', role);
    msgEl.innerHTML = formatMessage(text);
    messagesContainer.appendChild(msgEl);
    scrollToBottom();
  }

  // ── Format Message (basic markdown) ──
  function formatMessage(text) {
    // Bold
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Inline code
    text = text.replace(/`(.*?)`/g, '<code>$1</code>');
    // Line breaks to paragraphs
    const paragraphs = text.split('\n\n').filter(p => p.trim());
    if (paragraphs.length > 1) {
      return paragraphs.map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
    }
    return `<p>${text.replace(/\n/g, '<br>')}</p>`;
  }

  // ── Typing Indicator ──
  function showTypingIndicator() {
    isLoading = true;
    const typing = document.createElement('div');
    typing.classList.add('typing-indicator');
    typing.id = 'typing-indicator';
    typing.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    messagesContainer.appendChild(typing);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    isLoading = false;
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
  }

  // ── Scroll to Bottom ──
  function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // ── Gemini API Call ──
  async function fetchGeminiResponse() {
    if (!GEMINI_API_KEY) {
      removeTypingIndicator();
      addMessage('bot', 'API key belum dikonfigurasi. Silakan buka file src/js/chatbot-config.js dan masukkan Gemini API key Anda. Anda bisa mendapatkan API key gratis di aistudio.google.com/apikey.');
      chatHistory.push({
        role: 'model',
        parts: [{ text: 'API key belum dikonfigurasi.' }]
      });
      return;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    const body = {
      contents: chatHistory,
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      generationConfig: {
        temperature: 0.8,
        topP: 0.9,
        maxOutputTokens: 500,
      }
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, saya tidak bisa memproses respons saat ini.';

      removeTypingIndicator();
      addMessage('bot', reply);

      chatHistory.push({ role: 'model', parts: [{ text: reply }] });

    } catch (error) {
      removeTypingIndicator();
      console.error('Chatbot error:', error);
      addMessage('bot', `Terjadi kesalahan saat menghubungi AI: ${error.message}. Silakan coba lagi.`);
    }
  }
}
