import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { Message } from '../types';

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'ru';
}

const QUICK_QUESTIONS_EN = [
  'How do I cook frozen Manty and Pelmeni?',
  'What are your wholesale discount rates?',
  'Do you provide delivery in Seattle area?',
  'Are all your beef products 100% Halal?',
  'What is the difference between Frozen and Ready-to-eat?'
];

const QUICK_QUESTIONS_RU = [
  'Как правильно варить замороженные манты?',
  'Какие у вас скидки для оптовых покупателей?',
  'Есть ли доставка по Сиэтлу?',
  'Вся ли ваша продукция Халяль?',
  'В чем разница между замороженными и готовыми блюдами?'
];

export default function Chatbot({ isOpen, onClose, lang }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: lang === 'en' 
        ? "Hello! I am Hani's Kitchen AI Assistant. 🥟 Ask me anything about our Kyrgyz and European gourmet dishes, cooking instructions, or wholesale orders!"
        : "Приветствую! Я ИИ-помощник Hani's Kitchen. 🥟 Спросите меня о нашем меню, секретах приготовления или оптовых скидках!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: Math.random().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Map previous chat logs for context
      const chatHistory = messages.map((m) => ({
        role: m.role,
        text: m.text
      }));

      // Append new message
      chatHistory.push({ role: 'user', text: textToSend });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: chatHistory,
          lang: lang
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      
      const botMessage: Message = {
        id: Math.random().toString(),
        role: 'model',
        text: data.reply || (lang === 'en' ? "I'm sorry, I couldn't process that. Please try again." : "Извините, произошла ошибка. Пожалуйста, попробуйте еще раз."),
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error fetching chat response:', error);
      const errorMessage: Message = {
        id: Math.random().toString(),
        role: 'model',
        text: lang === 'en'
          ? "Oops! I cannot connect to the server right now. Feel free to contact us on WhatsApp: 206-666-8204!"
          : "Упс! Не удалось подключиться к серверу. Вы можете написать нам напрямую в WhatsApp: 206-666-8204!",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: lang === 'en' 
          ? "Hello! I am Hani's Kitchen AI Assistant. 🥟 Ask me anything about our Kyrgyz and European gourmet dishes, cooking instructions, or wholesale orders!"
          : "Приветствую! Я ИИ-помощник Hani's Kitchen. 🥟 Спросите меня о нашем меню, секретах приготовления или оптовых скидках!",
        timestamp: new Date()
      }
    ]);
  };

  if (!isOpen) return null;

  const quickQuestions = lang === 'en' ? QUICK_QUESTIONS_EN : QUICK_QUESTIONS_RU;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col w-[90vw] sm:w-[400px] h-[550px] bg-white rounded-2xl shadow-2xl border border-brand-mint/80 overflow-hidden animate-fade-in" id="chat-widget-container">
      
      {/* Header */}
      <div className="bg-brand-dark px-4 py-4 text-brand-light flex items-center justify-between border-b border-brand-accent/20">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-brand-mint/20 rounded-lg text-brand-medium">
            <Bot size={18} />
          </div>
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wide flex items-center gap-1.5">
              <span>Hani's AI Assistant</span>
              <Sparkles size={12} className="text-brand-accent fill-brand-accent" />
            </h4>
            <span className="text-[10px] text-brand-medium font-semibold uppercase tracking-wider block">
              {lang === 'en' ? 'Online • Powered by Gemini' : 'В сети • ИИ от Gemini'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleResetChat} 
            className="p-1.5 rounded-full text-brand-medium hover:text-white hover:bg-white/10 transition-colors"
            title={lang === 'en' ? 'Restart Chat' : 'Очистить чат'}
          >
            <RefreshCw size={14} />
          </button>
          <button 
            onClick={onClose} 
            className="p-1.5 rounded-full text-brand-medium hover:text-white hover:bg-white/10 transition-colors"
            id="close-chat-widget-btn"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Messages Body */}
      <div className="flex-1 overflow-y-auto bg-brand-light/40 p-4 space-y-4" ref={scrollRef} id="chat-messages-body">
        {messages.map((msg) => {
          const isBot = msg.role === 'model';
          return (
            <div 
              key={msg.id} 
              className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}
              id={`chat-msg-${msg.id}`}
            >
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs shadow-sm leading-relaxed ${
                isBot 
                  ? 'bg-white text-brand-dark border border-brand-mint/30 rounded-tl-none' 
                  : 'bg-brand-dark text-brand-light rounded-tr-none'
              }`}>
                {msg.text}
                <span className={`text-[8px] mt-1 block text-right ${isBot ? 'text-brand-dark/40' : 'text-brand-light/50'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading Spinner */}
        {isLoading && (
          <div className="flex justify-start animate-fade-in" id="chat-msg-loading">
            <div className="bg-white border border-brand-mint/30 text-brand-dark rounded-2xl rounded-tl-none px-4 py-2.5 text-xs shadow-sm flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-brand-medium" />
              <span>{lang === 'en' ? 'Cooking up a reply...' : 'Стряпаю ответ...'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Questions Board */}
      <div className="px-3 py-2 bg-brand-light border-t border-brand-mint/30 flex flex-nowrap gap-2 overflow-x-auto select-none" id="quick-questions-board">
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            disabled={isLoading}
            onClick={() => handleSendMessage(q)}
            className="shrink-0 bg-white hover:bg-brand-mint text-brand-dark/80 hover:text-brand-dark text-[10px] font-semibold py-1.5 px-3 rounded-full border border-brand-mint/50 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Tray */}
      <div className="p-3 bg-white border-t border-brand-mint/30 flex items-center gap-2" id="chat-input-tray">
        <input 
          type="text"
          disabled={isLoading}
          placeholder={lang === 'en' ? 'Type your cooking or discount query...' : 'Спросите про скидки, доставку...'}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
          className="flex-1 text-xs px-3 py-2 rounded-xl border border-brand-mint focus:outline-none focus:border-brand-medium bg-brand-light/30 text-brand-dark placeholder-brand-dark/40"
          id="chat-text-input"
        />
        <button
          onClick={() => handleSendMessage(inputValue)}
          disabled={!inputValue.trim() || isLoading}
          className="p-2.5 rounded-xl bg-brand-dark text-brand-light hover:bg-brand-dark/95 transition-colors disabled:opacity-40"
          id="chat-send-btn"
        >
          <Send size={14} />
        </button>
      </div>

    </div>
  );
}
