import { motion } from "motion/react";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  message: string;
  isBot: boolean;
  timestamp: string;
}

export function ChatMessage({ message, isBot, timestamp }: ChatMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex gap-3 ${isBot ? "justify-start" : "justify-end"}`}
    >
      {isBot && (
        <motion.div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{
            background: "linear-gradient(135deg, #9055A2 0%, #2E294E 100%)",
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <Bot className="w-5 h-5 text-white" />
        </motion.div>
      )}

      <div className={`flex flex-col gap-1 max-w-[70%] ${!isBot && "items-end"}`}>
        <motion.div
          className={`px-4 py-3 rounded-2xl backdrop-blur-sm relative overflow-hidden ${
            isBot
              ? "rounded-tl-none"
              : "rounded-tr-none"
          }`}
          style={{
            background: isBot
              ? "rgba(144, 85, 162, 0.15)"
              : "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)",
            border: isBot ? "1px solid rgba(144, 85, 162, 0.3)" : "none",
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <p className={`text-sm ${isBot ? "text-[#E8C1C5]" : "text-white"}`}>
            {message}
          </p>
        </motion.div>
        <span className="text-xs px-2" style={{ color: "#D499B9" }}>{timestamp}</span>
      </div>

      {!isBot && (
        <motion.div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{
            background: "linear-gradient(135deg, #D499B9 0%, #E8C1C5 100%)",
          }}
          whileHover={{ scale: 1.1, rotate: -5 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <User className="w-5 h-5 text-[#011638]" />
        </motion.div>
      )}
    </motion.div>
  );
}
