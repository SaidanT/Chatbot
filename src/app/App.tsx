import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ChatMessage } from "./components/ChatMessage";
import { FileUploadZone } from "./components/FileUploadZone";
import { ChatInput } from "./components/ChatInput";
import { ChatSidebar } from "./components/ChatSidebar";
import { AuthScreen } from "./components/AuthScreen";
import { GraduationCap, Sparkles, LogOut } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: string;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentChatId, setCurrentChatId] = useState(1);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "¡Hola! Soy tu asesor académico universitario. ¿En qué puedo ayudarte hoy?",
      isBot: true,
      timestamp: new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [showUpload, setShowUpload] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: messages.length + 1,
      text,
      isBot: false,
      timestamp: new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);

    // Simular respuesta del bot
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: "Entiendo tu consulta. Como asesor académico, puedo ayudarte con planificación de materias, requisitos de graduación, y orientación general. ¿Podrías darme más detalles?",
        isBot: true,
        timestamp: new Date().toLocaleTimeString("es-ES", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const handleLogin = (email: string, password: string) => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleNewChat = () => {
    setMessages([
      {
        id: 1,
        text: "¡Hola! Soy tu asesor académico universitario. ¿En qué puedo ayudarte hoy?",
        isBot: true,
        timestamp: new Date().toLocaleTimeString("es-ES", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setCurrentChatId(Date.now());
  };

  const handleSelectChat = (chatId: number) => {
    setCurrentChatId(chatId);
  };

  if (!isAuthenticated) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <div
      className="size-full flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #011638 0%, #2E294E 50%, #011638 100%)",
      }}
    >
      {/* Elementos de fondo animados */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: "#9055A2" }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{ background: "#D499B9" }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Contenedor principal */}
      <motion.div
        className="w-full max-w-7xl h-[90vh] rounded-3xl backdrop-blur-xl shadow-2xl overflow-hidden flex relative"
        style={{
          background: "rgba(1, 22, 56, 0.7)",
          border: "1px solid rgba(144, 85, 162, 0.3)",
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Sidebar */}
        <ChatSidebar
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          currentChatId={currentChatId}
        />

        {/* Área principal del chat */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <motion.div
            className="px-8 py-6 backdrop-blur-sm relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(46, 41, 78, 0.8) 0%, rgba(144, 85, 162, 0.3) 100%)",
              borderBottom: "1px solid rgba(144, 85, 162, 0.3)",
            }}
          >
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #9055A2 0%, #2E294E 100%)",
                  }}
                  animate={{
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <GraduationCap className="w-7 h-7 text-white" />
                </motion.div>
                <div>
                  <h1 className="text-xl" style={{ color: "#E8C1C5" }}>
                    Asesor Académico Universitario
                  </h1>
                  <div className="flex items-center gap-2 mt-1">
                    <motion.div
                      className="w-2 h-2 rounded-full"
                      style={{ background: "#9055A2" }}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [1, 0.6, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                    <span className="text-sm" style={{ color: "#D499B9" }}>En línea</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  onClick={() => setShowUpload(!showUpload)}
                  className="px-5 py-2.5 rounded-xl flex items-center gap-2"
                  style={{
                    background: showUpload
                      ? "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)"
                      : "rgba(144, 85, 162, 0.2)",
                    border: "1px solid rgba(144, 85, 162, 0.3)",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span className="text-sm text-white">
                    {showUpload ? "Ocultar" : "Subir"} Archivos
                  </span>
                </motion.button>

                <motion.button
                  onClick={handleLogout}
                  className="px-4 py-2.5 rounded-xl flex items-center gap-2"
                  style={{
                    background: "rgba(212, 153, 185, 0.2)",
                    border: "1px solid rgba(212, 153, 185, 0.3)",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Cerrar sesión"
                >
                  <LogOut className="w-4 h-4" style={{ color: "#D499B9" }} />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Zona de carga de archivos */}
          <motion.div
            initial={false}
            animate={{
              height: showUpload ? "auto" : 0,
              opacity: showUpload ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
            style={{
              borderBottom: showUpload ? "1px solid rgba(144, 85, 162, 0.3)" : "none",
            }}
          >
            <div className="p-6">
              <FileUploadZone />
            </div>
          </motion.div>

          {/* Área de mensajes */}
          <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg.text}
                isBot={msg.isBot}
                timestamp={msg.timestamp}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input de chat */}
          <div className="px-8 py-6 backdrop-blur-sm" style={{
            background: "rgba(1, 22, 56, 0.5)",
            borderTop: "1px solid rgba(144, 85, 162, 0.3)",
          }}>
            <ChatInput onSend={handleSendMessage} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
