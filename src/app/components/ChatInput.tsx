import { motion } from "motion/react";
import { Send, Sparkles } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
}

export function ChatInput({ onSend }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message);
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <motion.div
        className="relative rounded-2xl overflow-hidden backdrop-blur-md"
        style={{
          background: "rgba(46, 41, 78, 0.5)",
          border: `2px solid ${isFocused ? "#9055A2" : "rgba(144, 85, 162, 0.3)"}`,
        }}
        animate={{
          boxShadow: isFocused
            ? "0 0 30px rgba(144, 85, 162, 0.4)"
            : "0 0 0px rgba(144, 85, 162, 0)",
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-3 px-5 py-4">
          <motion.div
            animate={{
              rotate: isFocused ? [0, 10, -10, 0] : 0,
            }}
            transition={{
              duration: 0.5,
              repeat: isFocused ? Infinity : 0,
              repeatDelay: 2,
            }}
          >
            <Sparkles className="w-5 h-5" style={{ color: "#9055A2" }} />
          </motion.div>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Escribe tu consulta académica..."
            className="flex-1 bg-transparent outline-none text-sm placeholder:opacity-50"
            style={{ color: "#E8C1C5" }}
          />

          <motion.button
            type="submit"
            disabled={!message.trim()}
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: message.trim()
                ? "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)"
                : "rgba(144, 85, 162, 0.2)",
            }}
            whileHover={message.trim() ? { scale: 1.1, rotate: 5 } : {}}
            whileTap={message.trim() ? { scale: 0.95 } : {}}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Send className="w-4 h-4 text-white" />
          </motion.button>
        </div>
      </motion.div>
    </form>
  );
}
