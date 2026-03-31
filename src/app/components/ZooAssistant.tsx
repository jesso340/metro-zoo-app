import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "assistant";
  timestamp: Date;
  buttons?: { label: string; value: string }[];
}

type SignupStep = "idle" | "membership-type" | "personal-info-name" | "personal-info-email" | "personal-info-phone" | "payment" | "confirmation" | "complete";

const assistantResponses = [
  {
    keywords: ["itinerary", "family", "penguin", "baby penguin", "best plan"],
    response: "Perfect! For a family of 4 wanting to see baby penguins, I recommend our 'Family Adventure' itinerary (4 hours). 🐧\n\nThis plan includes:\n1. Red Pandas\n2. Elephant Encounter\n3. Lunch Break\n4. Lemur Forest\n5. Sea Otters\n6. Giraffe Feeding\n\nThe best time to see our adorable baby penguins is during the Penguin Plunge at 1:00 PM in the Antarctic Zone - they're incredibly playful at this time!\n\nAs a non-member, general admission is $35/adult and $25/child (ages 3-12). For a family of 4, that's typically $120+ per visit.\n\nWould you like to sign up for a Family Membership? For just $199/year, you'd get:\n✨ Unlimited visits for your whole family\n🎟️ Free guest passes\n💰 20% off feeding experiences\n🍽️ 15% off dining\n\nYou'd save money after just 2 visits! Interested in learning more about membership?"
  },
  {
    keywords: ["hour", "time", "open", "close", "schedule"],
    response: "At Metro Zoo is open daily from 9:00 AM to 5:00 PM. During summer months (June-August), we extend our hours until 7:00 PM! 🌞"
  },
  {
    keywords: ["feed", "feeding", "animal feeding"],
    response: "We have several feeding experiences throughout the day! Sea lion feeding is at 11 AM and 3 PM, penguin feeding at 10:30 AM and 2:30 PM, and giraffe feeding from 12 PM to 1 PM. As a member, you can book these experiences at a 20% discount! 🦒"
  },
  {
    keywords: ["member", "membership", "benefit"],
    response: "As a valued member, you enjoy unlimited visits, free guest passes, exclusive member events, early access to exhibits, and discounts at our restaurants and gift shop! Check the Benefits page for your full perks. ✨"
  },
  {
    keywords: ["parking", "park"],
    response: "Member parking is complimentary! Just show your membership card or digital pass at the entrance gate. Parking lots open 30 minutes before the zoo opens. 🅿️"
  },
  {
    keywords: ["restaurant", "food", "eat", "dining", "cafe"],
    response: "We have three dining options: The Savanna Café (main restaurant), Rainforest Bites (quick service), and The Watering Hole (snacks & drinks). Members get 15% off all food purchases! 🍽️"
  },
  {
    keywords: ["event", "upcoming", "special"],
    response: "Upcoming member events include: Zoo Nights (April 15), Conservation Day (April 22), and the Spring Member Gala (May 10). Check your Notifications page for details and RSVP! 🎉"
  },
  {
    keywords: ["map", "direction", "find", "locate", "where"],
    response: "You can find an interactive map on the Visit page! It shows all exhibits, facilities, and current animal locations. You can also download our mobile app for turn-by-turn navigation. 🗺️"
  },
  {
    keywords: ["animal", "see", "exhibit"],
    response: "We have over 500 animals across 8 major exhibits including African Savanna, Tropical Rainforest, Arctic Zone, Primate Paradise, Aquatic Realm, Australian Outback, Reptile House, and the Children's Petting Zoo! 🦁"
  },
  {
    keywords: ["guest", "bring", "friend", "pass"],
    response: "Your membership includes 4 complimentary guest passes per year! You can also bring guests at a 50% discount. Check your Benefits page to see your remaining passes. 👥"
  },
  {
    keywords: ["conservation", "donate", "support"],
    response: "Thank you for caring about conservation! Members like you have helped us raise over $2.4M for wildlife protection. Visit our Community page to see your impact and learn about current initiatives. 🌍"
  },
  {
    keywords: ["hi", "hello", "hey"],
    response: "Hello Grace! 👋 Welcome to the Zoo Assistant. I'm here to help you with anything related to At Metro Zoo - hours, events, animals, or your membership benefits. What would you like to know?"
  },
  {
    keywords: ["thank", "thanks"],
    response: "You're welcome! Is there anything else I can help you with today? 😊"
  }
];

function getAssistantResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  for (const responseObj of assistantResponses) {
    if (responseObj.keywords.some(keyword => lowerMessage.includes(keyword))) {
      return responseObj.response;
    }
  }
  
  return "I'd be happy to help you with information about At Metro Zoo! You can ask me about our hours, feeding times, member benefits, upcoming events, dining options, exhibits, or anything else. What would you like to know? 🦁";
}

export function ZooAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [signupStep, setSignupStep] = useState<SignupStep>("idle");
  const [signupData, setSignupData] = useState({
    membershipType: "",
    name: "",
    email: "",
    phone: "",
    cardNumber: "",
  });
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hi Grace! 👋 I'm your Zoo Assistant. I can help you with visiting hours, animal feeding times, member benefits, upcoming events, and more. How can I help you today?",
      sender: "assistant",
      timestamp: new Date()
    }
  ]);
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
    const userInput = inputValue;
    setInputValue("");

    // Handle signup flow
    setTimeout(() => {
      let responseText = "";
      const lowerInput = userInput.toLowerCase();

      // Check if user is saying yes to membership
      if (signupStep === "idle" && (lowerInput.includes("yes") || lowerInput.includes("sure") || lowerInput.includes("interested") || lowerInput.includes("sign up"))) {
        setSignupStep("membership-type");
        responseText = "Excellent choice! 🎉 Let's get you set up with a membership.\n\nWe have three membership options:\n\n🌟 Individual - $99/year\nUnlimited visits for one adult\n\n👨‍👩‍👧‍👦 Family - $199/year\nUnlimited visits for 2 adults + up to 4 children\nBest value for families!\n\n💎 Premium Family - $299/year\nEverything in Family, plus:\n• 8 guest passes (instead of 4)\n• Behind-the-scenes tours\n• VIP event access\n\nWhich membership would you like? (Individual, Family, or Premium)";
      }
      // Membership type selection
      else if (signupStep === "membership-type") {
        if (lowerInput.includes("family") && !lowerInput.includes("premium")) {
          setSignupData(prev => ({ ...prev, membershipType: "Family" }));
          setSignupStep("personal-info-name");
          responseText = "Perfect! The Family Membership at $199/year is a great choice! 👨‍👩‍👧‍👦\n\nLet's collect some information to set up your account.\n\nWhat's your full name?";
        } else if (lowerInput.includes("premium")) {
          setSignupData(prev => ({ ...prev, membershipType: "Premium Family" }));
          setSignupStep("personal-info-name");
          responseText = "Excellent! The Premium Family Membership at $299/year includes exclusive benefits! 💎\n\nLet's get your account set up.\n\nWhat's your full name?";
        } else if (lowerInput.includes("individual")) {
          setSignupData(prev => ({ ...prev, membershipType: "Individual" }));
          setSignupStep("personal-info-name");
          responseText = "Great choice! The Individual Membership at $99/year is perfect for solo visits! 🌟\n\nLet's get started with your information.\n\nWhat's your full name?";
        } else {
          responseText = "Please choose one of our membership types: Individual, Family, or Premium Family.";
        }
      }
      // Collect name
      else if (signupStep === "personal-info-name") {
        setSignupData(prev => ({ ...prev, name: userInput }));
        setSignupStep("personal-info-email");
        responseText = `Great! Thanks ${userInput}! 👋\n\nWhat's your email address? We'll send your digital membership card there.`;
      }
      // Collect email
      else if (signupStep === "personal-info-email") {
        setSignupData(prev => ({ ...prev, email: userInput }));
        setSignupStep("personal-info-phone");
        responseText = "Perfect! ✉️\n\nAnd what's your phone number? (for appointment reminders and special offers)";
      }
      // Collect phone
      else if (signupStep === "personal-info-phone") {
        setSignupData(prev => ({ ...prev, phone: userInput }));
        setSignupStep("payment");
        responseText = "Awesome! 📱\n\nNow let's set up payment. What's your credit card number? (Don't worry, this is just a prototype - no real payment will be processed!)";
      }
      // Collect payment
      else if (signupStep === "payment") {
        setSignupData(prev => ({ ...prev, cardNumber: userInput }));
        setSignupStep("confirmation");
        responseText = "Payment information received! 💳\n\nLet me confirm your details before we finalize...";

        // Auto-proceed to confirmation after a delay
        setTimeout(() => {
          setSignupStep("complete");
          const confirmationMessage: Message = {
            id: (Date.now() + 2).toString(),
            text: `🎉 Congratulations, ${signupData.name || "Grace"}! Your membership is complete!\n\n✅ Membership Type: ${signupData.membershipType}\n✅ Email: ${signupData.email}\n✅ Phone: ${signupData.phone}\n\nYour digital membership card has been sent to your email! You can start using your benefits immediately.\n\n🎟️ Your membership includes:\n• Unlimited zoo visits\n• Free parking\n• Member-exclusive events\n• Discounts on food & experiences\n\nReady to plan your first visit? I can help you choose the best itinerary for seeing those baby penguins! 🐧`,
            sender: "assistant",
            timestamp: new Date()
          };
          setMessages(prev => [...prev, confirmationMessage]);

          // Reset signup flow
          setTimeout(() => {
            setSignupStep("idle");
          }, 1000);
        }, 2000);
      }
      // Default responses when not in signup flow
      else {
        responseText = getAssistantResponse(userInput);
      }

      if (responseText) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: responseText,
          sender: "assistant",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    }, 800);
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
            className="fixed bottom-20 right-6 md:bottom-8 md:right-8 w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full shadow-2xl flex items-center justify-center text-white z-30 hover:from-green-700 hover:to-green-800 transition-all"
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
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-[90vw] md:w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden border border-neutral-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Zoo Assistant</h3>
                  <p className="text-xs text-green-100">Always here to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="text-white" size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.sender === "user"
                        ? "bg-green-600 text-white"
                        : "bg-white border border-neutral-200 text-neutral-900"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "user" ? "text-green-100" : "text-neutral-400"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-neutral-200">
              <div className="flex items-end gap-2">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  rows={1}
                  className="flex-1 resize-none rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  style={{ maxHeight: "100px" }}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-neutral-300 disabled:cursor-not-allowed text-white rounded-xl p-3 transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}