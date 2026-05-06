import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Plus, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface Chat {
  id: number;
  title: string;
  lastMessage: string;
  timestamp: string;
}

interface ChatSidebarProps {
  onNewChat: () => void;
  onSelectChat: (chatId: number) => void;
  currentChatId: number;
}

export function ChatSidebar({ onNewChat, onSelectChat, currentChatId }: ChatSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [chats, setChats] = useState<Chat[]>([
    {
      id: 1,
      title: "Consulta sobre materias",
      lastMessage: "¿Qué materias debo cursar este semestre?",
      timestamp: "Hace 2 horas",
    },
    {
      id: 2,
      title: "Requisitos de graduación",
      lastMessage: "¿Cuáles son los requisitos para graduarme?",
      timestamp: "Ayer",
    },
    {
      id: 3,
      title: "Plan de estudios",
      lastMessage: "Necesito ayuda con mi plan de estudios",
      timestamp: "Hace 3 días",
    },
  ]);

  const deleteChat = (chatId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setChats(chats.filter((chat) => chat.id !== chatId));
  };

  return (
    <motion.div
      className="h-full flex flex-col backdrop-blur-xl relative overflow-hidden"
      style={{
        background: "rgba(1, 22, 56, 0.9)",
        borderRight: "1px solid rgba(144, 85, 162, 0.3)",
      }}
      initial={{ width: 320 }}
      animate={{ width: isCollapsed ? 60 : 320 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Botón de colapsar */}
      <motion.button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-4 -right-3 z-20 w-6 h-6 rounded-full flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)",
          border: "2px solid rgba(1, 22, 56, 0.9)",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isCollapsed ? (
          <ChevronRight className="w-3 h-3 text-white" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-white" />
        )}
      </motion.button>

      <AnimatePresence mode="wait">
        {!isCollapsed ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col h-full"
          >
            {/* Header */}
            <div className="p-5 border-b" style={{ borderColor: "rgba(144, 85, 162, 0.3)" }}>
              <h2 className="text-lg mb-4" style={{ color: "#E8C1C5" }}>
                Historial de Chats
              </h2>
              <motion.button
                onClick={onNewChat}
                className="w-full px-4 py-3 rounded-xl flex items-center justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Plus className="w-4 h-4 text-white" />
                <span className="text-sm text-white">Nuevo Chat</span>
              </motion.button>
            </div>

            {/* Lista de chats */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {chats.map((chat) => (
                <motion.div
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  className="group relative p-3 rounded-xl cursor-pointer"
                  style={{
                    background:
                      currentChatId === chat.id
                        ? "rgba(144, 85, 162, 0.3)"
                        : "rgba(46, 41, 78, 0.3)",
                    border: `1px solid ${
                      currentChatId === chat.id
                        ? "rgba(144, 85, 162, 0.5)"
                        : "rgba(144, 85, 162, 0.2)"
                    }`,
                  }}
                  whileHover={{
                    scale: 1.02,
                    background: "rgba(144, 85, 162, 0.25)",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start gap-3">
                    <MessageSquare
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: "#9055A2" }}
                    />
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-sm truncate"
                        style={{ color: "#E8C1C5" }}
                      >
                        {chat.title}
                      </h3>
                      <p className="text-xs truncate mt-1" style={{ color: "#D499B9" }}>
                        {chat.lastMessage}
                      </p>
                      <p className="text-xs mt-1" style={{ color: "#9055A2" }}>{chat.timestamp}</p>
                    </div>
                    <motion.button
                      onClick={(e) => deleteChat(chat.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-white/10 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Trash2 className="w-3.5 h-3.5" style={{ color: "#D499B9" }} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-5 gap-4"
          >
            <motion.button
              onClick={onNewChat}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)",
              }}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <Plus className="w-5 h-5 text-white" />
            </motion.button>

            <div className="flex-1 overflow-y-auto space-y-3">
              {chats.map((chat) => (
                <motion.button
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      currentChatId === chat.id
                        ? "rgba(144, 85, 162, 0.5)"
                        : "rgba(46, 41, 78, 0.5)",
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageSquare className="w-4 h-4" style={{ color: "#E8C1C5" }} />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
