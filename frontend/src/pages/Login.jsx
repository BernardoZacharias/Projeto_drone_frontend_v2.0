import { motion } from "framer-motion";
import { Eye, Lock, User } from "lucide-react";
import { useState } from "react";

export default function Login({ setPage }) {
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setPage("dashboard");
  }

  return (
    <main className="login-page">
      <div className="login-background" />

      <motion.form
        className="login-card"
        onSubmit={handleLogin}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <span className="tag">Área restrita</span>
        <h1>Acesso ao sistema</h1>
        <p>Entre para gerenciar empresas, leituras e operações com drone.</p>

        <label>
          Usuário
          <div className="input-box">
            <User size={20} />
            <input type="text" placeholder="admin@gestock.com" />
          </div>
        </label>

        <label>
          Senha
          <div className="input-box">
            <Lock size={20} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              <Eye size={20} />
            </button>
          </div>
        </label>

        <button className="login-button">Entrar</button>

        <button
          type="button"
          className="back-button"
          onClick={() => setPage("home")}
        >
          Voltar para início
        </button>
      </motion.form>
    </main>
  );
}