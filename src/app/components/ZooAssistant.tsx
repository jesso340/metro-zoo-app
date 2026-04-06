import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Sparkles, Calendar, MapPin, Sun, Users, Clock, Info, Heart, ChevronRight, Play, CheckCircle, Navigation, TrendingUp } from "lucide-react";
import { familyEvent, benefits } from "../data/mockData";

interface Message {
  id: string;
  text: string;
  sender: "user" | "assistant";
  timestamp: Date;
  type?: "text" | "recommendation" | "planning" | "guidance" | "fallback";
  data?: any;
  buttons?: { label: string; value: string; action?: string }[];
}

type AgentState = "idle" | "recommendation" | "planning" | "guidance" | "fallback";

export function ZooAssistant({ initialState, onStateChange }: { initialState?: AgentState, onStateChange?: (state: AgentState) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [agentState, setAgentState] = useState<AgentState>(initialState || "idle");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hi Grace! 👋 I'm your Zoo Assistant. How can I help you today?",
      sender: "assistant",
      timestamp: new Date()
    }
  ]);

  useEffect(() => {
    if (initialState === "recommendation") {
      setIsOpen(true);
      setAgentState("recommendation");
      triggerRecommendation();
    }
  }, [initialState]);

  const triggerRecommendation = () => {
    const newMessage: Message = {
      id: "rec-1",
      text: "Here’s a great match for your family today",
      sender: "assistant",
      timestamp: new Date(),
      type: "recommendation",
      data: familyEvent,
      buttons: [
        { label: "Plan My Visit", value: "plan", action: "planning" },
        { label: "Save for Later", value: "save" },
        { label: "View in App", value: "view" }
      ]
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const triggerPlanning = () => {
    const newMessage: Message = {
      id: "plan-1",
      text: "I've put together a quick plan for you! 📝",
      sender: "assistant",
      timestamp: new Date(),
      type: "planning",
      data: {
        arrivalTime: "10:15 AM",
        itinerary: [
          { time: "10:30 AM", stop: "Family Conservation Day (Event)", priority: "High" },
          { time: "12:15 PM", stop: "Elephant Care Picnic Area", priority: "Med" },
          { time: "1:30 PM", stop: "Red Panda Forest", priority: "High" }
        ],
        priority: "Focus on the Conservation Event as it's time-sensitive."
      }
    };
    setMessages(prev => [...prev, newMessage]);

    // Simulate in-the-moment guidance after a short delay
    setTimeout(() => {
      triggerGuidance();
    }, 4000);
  };

  const triggerGuidance = () => {
    const newMessage: Message = {
      id: "guide-1",
      text: "You’re just in time — sea lion feeding starts in 15 minutes. 🦭",
      sender: "assistant",
      timestamp: new Date(),
      type: "guidance",
      buttons: [
        { label: "Guide Me There", value: "guide" }
      ]
    };
    setMessages(prev => [...prev, newMessage]);

    // Simulate fallback after another delay
    setTimeout(() => {
      triggerFallback();
    }, 6000);
  };

  const triggerFallback = () => {
    const newMessage: Message = {
      id: "fallback-1",
      text: "Looks like you might miss the penguin hatching — want to watch it live instead? 🐧",
      sender: "assistant",
      timestamp: new Date(),
      type: "fallback",
      data: {
        previewUrl: "https://images.unsplash.com/photo-1591905470163-f269a9972740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5ndWluJTIwem9vJTIwbGl2ZXN0cmVhbXxlbnwxfHx8fDE3NzQ0NjcyODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      buttons: [
        { label: "Watch Live", value: "watch" }
      ]
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleAction = (button: any) => {
    if (button.action === "planning") {
      setAgentState("planning");
      if (onStateChange) onStateChange("planning");
      triggerPlanning();
    }
  };

  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-[calc(80px+env(safe-area-inset-bottom))] right-[48px] md:bottom-8 md:right-[52px] w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full shadow-2xl flex items-center justify-center text-white z-60 hover:from-green-700 hover:to-green-800 transition-all"
          >
            <MessageCircle size={28} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-[calc(80px+env(safe-area-inset-bottom))] right-[48px] md:bottom-8 md:right-[52px] w-[90vw] md:w-[400px] h-[70vh] max-h-[700px] bg-white rounded-3xl shadow-2xl z-60 flex flex-col overflow-hidden border border-neutral-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-5 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                  <Sparkles className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-white tracking-tight">Zoo Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
                    <p className="text-[11px] font-medium text-green-100/90">Online • Intelligent Mode</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors text-white/80 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-neutral-50/50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[90%] ${message.sender === "user" ? "" : "w-full"}`}>
                    <div
                      className={`rounded-[22px] px-4 py-3.5 shadow-sm ${
                        message.sender === "user"
                          ? "bg-green-600 text-white rounded-tr-none ml-auto"
                          : "bg-white border border-neutral-100 text-neutral-900 rounded-tl-none"
                      }`}
                    >
                      <p className={`text-[15px] leading-relaxed whitespace-pre-wrap ${message.sender === "user" ? "font-medium" : "font-semibold text-neutral-700"}`}>
                        {message.text}
                      </p>
                      
                      {/* Rich Content Cards */}
                      {message.type === "recommendation" && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-4 bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-md"
                        >
                          <img src={message.data.image} alt={message.data.title} className="w-full h-40 object-cover" />
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-[17px] font-bold text-neutral-900">{message.data.title}</h4>
                              <div className="flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full text-xs font-bold">
                                <Sun size={12} />
                                {message.data.weather.temp}°F
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              <div className="flex items-center gap-1 text-[11px] font-bold bg-neutral-100 text-neutral-600 px-2 py-1 rounded-md uppercase tracking-wider">
                                <Clock size={12} />
                                {message.data.time}
                              </div>
                              <div className="flex items-center gap-1 text-[11px] font-bold bg-green-50 text-green-700 px-2 py-1 rounded-md uppercase tracking-wider">
                                <MapPin size={12} />
                                {message.data.location}
                              </div>
                            </div>

                            <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100/50 mb-4">
                              <p className="text-sm font-semibold text-amber-900 leading-snug">
                                <Heart size={14} className="inline mr-1 mb-0.5" />
                                {message.data.reasoning}
                              </p>
                            </div>

                            <ul className="space-y-2">
                              {message.data.highlights.map((h: string, i: number) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-neutral-600 font-medium">
                                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                  {h}
                                </li>
                              ))}
                            </ul>
                            
                            <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between">
                              <span className="text-xs font-bold text-green-700 uppercase tracking-tight">{message.data.membershipBenefit}</span>
                              <div className="flex items-center gap-1 text-neutral-500 text-[11px] font-bold">
                                <Users size={12} />
                                {message.data.crowdLevel} Crowds
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {message.type === "planning" && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-4 space-y-3"
                        >
                          <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-200 shadow-inner">
                            <div className="flex justify-between items-center mb-4">
                              <h4 className="text-[15px] font-bold text-neutral-800">Grace’s Optimized Day</h4>
                              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Arrival: {message.data.arrivalTime}</span>
                            </div>
                            <div className="space-y-4 relative before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-0.5 before:bg-green-200">
                              {message.data.itinerary.map((item: any, i: number) => (
                                <div key={i} className="flex gap-4 relative">
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${i === 0 ? "bg-green-600 text-white" : "bg-white border-2 border-green-200 text-green-700"}`}>
                                    {i === 0 ? <CheckCircle size={14} /> : <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex justify-between">
                                      <p className="text-[14px] font-bold text-neutral-800">{item.stop}</p>
                                      <span className="text-[11px] font-bold text-neutral-400">{item.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2 mt-1">
                                      <span className={`text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-md ${item.priority === "High" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"}`}>
                                        {item.priority} Priority
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="bg-green-50 p-3 rounded-xl border border-green-100 flex items-start gap-3">
                            <div className="p-1.5 bg-white rounded-lg border border-green-200">
                              <Info size={14} className="text-green-600" />
                            </div>
                            <p className="text-[13px] font-bold text-green-900/80 leading-snug">
                              {message.data.priority}
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {message.type === "guidance" && (
                        <div className="mt-3 bg-blue-50 rounded-xl p-3 border border-blue-100 flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
                            <Navigation size={20} />
                          </div>
                          <div className="flex-1">
                            <p className="text-[14px] font-bold text-blue-900 leading-tight">Sea Lion Stadium is 5 min away</p>
                            <p className="text-[11px] font-bold text-blue-700 uppercase mt-0.5 tracking-tight">Tap for live navigation</p>
                          </div>
                        </div>
                      )}

                      {message.type === "fallback" && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mt-4 bg-black rounded-2xl overflow-hidden shadow-2xl relative group"
                        >
                          <img src={message.data.previewUrl} alt="Live Stream" className="w-full h-40 object-cover opacity-80" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform cursor-pointer">
                              <Play className="text-white fill-white ml-1" size={24} />
                            </div>
                          </div>
                          <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 uppercase tracking-tighter">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            Live
                          </div>
                        </motion.div>
                      )}

                      {/* Buttons Area */}
                      {message.buttons && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {message.buttons.map((btn, i) => (
                            <button
                              key={i}
                              onClick={() => handleAction(btn)}
                              className={`flex-1 min-w-[120px] px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-[0.98] ${
                                i === 0 
                                  ? "bg-green-600 text-white shadow-lg shadow-green-600/30 hover:bg-green-700" 
                                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-neutral-200/50"
                              }`}
                            >
                              {btn.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <p className={`text-[10px] font-bold mt-2 text-neutral-400 uppercase tracking-widest ${message.sender === "user" ? "text-right" : ""}`}>
                      {message.sender === "assistant" ? "Zoo AI • " : ""}
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-neutral-100 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <div className="flex items-center gap-3 bg-neutral-50 rounded-2xl border border-neutral-200 px-4 py-1.5 focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500/50 transition-all">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tell me what you're looking for..."
                  rows={1}
                  className="flex-1 resize-none bg-transparent border-none px-0 py-2.5 text-sm font-semibold text-neutral-800 focus:ring-0 placeholder:text-neutral-400"
                  style={{ maxHeight: "100px" }}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-neutral-200 disabled:text-neutral-400 text-white rounded-[14px] p-2.5 transition-all shadow-md active:scale-90"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
