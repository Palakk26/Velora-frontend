import React, { useState } from 'react';
import { X, Send, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import chatbotIcon from '../assets/chatbot.jpeg';

const AIAssistantWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! 👋 I'm Velora AI Assistant. How can I help you find the perfect gift today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const suggestions = [
    "🎁 Suggest a gift for my girlfriend",
    "🎂 Birthday gift ideas",
    "✨ Personalized gifts"
  ];

  const handleSend = (text = input) => {
    if (!text.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { id: Date.now(), text, sender: 'user' }]);
    setInput('');

    // Mock bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: "I can certainly help with that! However, I am currently in demonstration mode. Our backend AI is being connected.", 
        sender: 'bot' 
      }]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-4 right-4 z-50 rounded-full shadow-2xl transition-colors transform origin-bottom-right w-20 h-20 lg:w-[6rem] lg:h-[6rem] ${isOpen ? 'hidden' : 'bg-primary text-gold hover:bg-black'}`}
      >
        <img src={chatbotIcon} alt="Chatbot" className="w-full h-full rounded-full object-cover" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 right-4 left-4 sm:right-6 sm:left-auto w-[calc(100%-2rem)] sm:w-96 sm:max-w-[42rem] lg:w-[52rem] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-100 transform origin-bottom-right"
          >
            {/* Header */}
            <div className="bg-cream p-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="bg-white p-2 rounded-full shadow-sm w-12 h-12 flex items-center justify-center">
                  <img src={chatbotIcon} alt="Chatbot" className="w-10 h-10 rounded-full object-cover" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-primary text-sm sm:text-base">Velora AI Assistant ✨</h3>
                  <p className="text-[11px] sm:text-xs text-gray-500">Your smart gifting companion</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-5 overflow-y-auto min-h-[380px] max-h-[520px] bg-gray-50 flex flex-col space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`max-w-[80%] rounded-2xl p-4 text-base ${
                    msg.sender === 'user' 
                      ? 'bg-gold text-white self-end rounded-tr-sm' 
                      : 'bg-white text-primary self-start rounded-tl-sm shadow-sm border border-gray-100'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              
              {/* Suggestions */}
              {messages.length === 1 && (
                <div className="flex flex-col space-y-2 mt-2">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(suggestion)}
                      className="bg-white border border-gray-200 text-gray-600 text-xs py-2 px-3 rounded-full text-left hover:border-gold hover:text-gold transition-colors self-start shadow-sm"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 pl-5 pr-24 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-base"
                />
                <div className="absolute right-2 flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gold transition-colors">
                    <Mic className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleSend()}
                    className="p-2.5 bg-gold text-white rounded-full hover:bg-gold-dark transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistantWidget;
