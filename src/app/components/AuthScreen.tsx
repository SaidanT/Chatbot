import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Mail, Lock, User, Sparkles } from "lucide-react";
import { useState } from "react";

interface AuthScreenProps {
  onLogin: (email: string, password: string) => void;
}

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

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

      {/* Partículas flotantes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: i % 2 === 0 ? "#9055A2" : "#D499B9",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Contenedor de autenticación */}
      <motion.div
        className="w-full max-w-md rounded-3xl backdrop-blur-xl shadow-2xl overflow-hidden relative"
        style={{
          background: "rgba(1, 22, 56, 0.8)",
          border: "1px solid rgba(144, 85, 162, 0.3)",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header con logo */}
        <div className="p-8 text-center relative">
          <motion.div
            className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4"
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
            <GraduationCap className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-2xl mb-2" style={{ color: "#E8C1C5" }}>
            Asesor Académico
          </h1>
          <p className="text-sm opacity-70">Tu asistente universitario inteligente</p>
        </div>

        {/* Tabs */}
        <div className="px-8 flex gap-2 mb-6">
          <motion.button
            onClick={() => setIsLogin(true)}
            className="flex-1 py-3 rounded-xl text-sm transition-all"
            style={{
              background: isLogin
                ? "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)"
                : "rgba(46, 41, 78, 0.5)",
              color: isLogin ? "#fff" : "#E8C1C5",
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Iniciar Sesión
          </motion.button>
          <motion.button
            onClick={() => setIsLogin(false)}
            className="flex-1 py-3 rounded-xl text-sm transition-all"
            style={{
              background: !isLogin
                ? "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)"
                : "rgba(46, 41, 78, 0.5)",
              color: !isLogin ? "#fff" : "#E8C1C5",
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Registrarse
          </motion.button>
        </div>

        {/* Formulario */}
        <AnimatePresence mode="wait">
          <motion.form
            key={isLogin ? "login" : "register"}
            onSubmit={handleSubmit}
            className="px-8 pb-8 space-y-4"
            initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
            transition={{ duration: 0.3 }}
          >
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm opacity-80" style={{ color: "#E8C1C5" }}>
                  Nombre completo
                </label>
                <div
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: "rgba(46, 41, 78, 0.5)",
                    border: "1px solid rgba(144, 85, 162, 0.3)",
                  }}
                >
                  <User className="w-5 h-5" style={{ color: "#9055A2" }} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="flex-1 bg-transparent outline-none text-sm"
                    style={{ color: "#E8C1C5" }}
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm opacity-80" style={{ color: "#E8C1C5" }}>
                Correo electrónico
              </label>
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{
                  background: "rgba(46, 41, 78, 0.5)",
                  border: "1px solid rgba(144, 85, 162, 0.3)",
                }}
              >
                <Mail className="w-5 h-5" style={{ color: "#9055A2" }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="flex-1 bg-transparent outline-none text-sm"
                  style={{ color: "#E8C1C5" }}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm opacity-80" style={{ color: "#E8C1C5" }}>
                Contraseña
              </label>
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{
                  background: "rgba(46, 41, 78, 0.5)",
                  border: "1px solid rgba(144, 85, 162, 0.3)",
                }}
              >
                <Lock className="w-5 h-5" style={{ color: "#9055A2" }} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="flex-1 bg-transparent outline-none text-sm"
                  style={{ color: "#E8C1C5" }}
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                  style={{ color: "#D499B9" }}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            )}

            <motion.button
              type="submit"
              className="w-full py-4 rounded-xl flex items-center justify-center gap-2 mt-6"
              style={{
                background: "linear-gradient(135deg, #9055A2 0%, #D499B9 100%)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm text-white">
                {isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
              </span>
            </motion.button>

            {!isLogin && (
              <p className="text-xs text-center opacity-60 mt-4">
                Al registrarte, aceptas nuestros términos de servicio y política de
                privacidad
              </p>
            )}
          </motion.form>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
