import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-2xl z-50 transition-colors ${isOpen ? 'hidden' : 'bg-primary text-gold hover:bg-black'}`}
      >
        <Bot className="w-6 h-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-100"
          >
            {/* Header */}
            <div className="bg-cream p-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="bg-white p-2 rounded-full shadow-sm">
                  <Bot className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-primary">Velora AI Assistant ✨</h3>
                  <p className="text-xs text-gray-500">Your smart gifting companion</p>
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
            <div className="flex-1 p-4 overflow-y-auto min-h-[300px] max-h-[400px] bg-gray-50 flex flex-col space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`max-w-[80%] rounded-2xl p-3 text-sm ${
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
            <div className="p-3 bg-white border-t border-gray-100">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-4 pr-20 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm"
                />
                <div className="absolute right-1 flex items-center space-x-1">
                  <button className="p-1.5 text-gray-400 hover:text-gold transition-colors">
                    <Mic className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleSend()}
                    className="p-1.5 bg-gold text-white rounded-full hover:bg-gold-dark transition-colors"
                  >
                    <Send className="w-4 h-4" />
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
