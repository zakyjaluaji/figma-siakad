import { useState } from "react";
import { motion } from "motion/react";
import { LoginPage } from "./components/LoginPage";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { SuperAdminDashboard } from "./components/SuperAdminDashboard";
import logoISI from "figma:asset/0ccfc590745348c816f76308e81c60a62bd94bc5.png";
import batikParang from "figma:asset/90b7d737aee090432caeffa9283a7662d43d26dc.png";

type Page = "login" | "forgot-password" | "superadmin-dashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("login");

  const handleLogin = () => {
    // Untuk prototipe, langsung ke dashboard superadmin
    setCurrentPage("superadmin-dashboard");
  };

  // Jika sudah login, tampilkan dashboard tanpa background batik
  if (currentPage === "superadmin-dashboard") {
    return <SuperAdminDashboard onLogout={() => setCurrentPage("login")} />;
  }

  // Halaman login & forgot password dengan background batik
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Image */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${batikParang})` }}
        initial={{ scale: 1 }}
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, -20, 0],
          y: [0, -20, 0]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Overlay Layer */}
      <div className="absolute inset-0 bg-blue-900/85" />
      
      {/* Header */}
      <header className="bg-blue-600/90 backdrop-blur-sm text-white p-4 shadow-md relative z-10">
        <div className="flex items-center gap-3">
          <img src={logoISI} alt="Logo ISI Surakarta" className="w-10 h-10 brightness-0 invert" />
          <h1>Sistem Akademik ISI Surakarta</h1>
        </div>
      </header>

      {/* Page Content */}
      {currentPage === "login" && (
        <LoginPage 
          onForgotPassword={() => setCurrentPage("forgot-password")}
          onLogin={handleLogin}
        />
      )}
      
      {currentPage === "forgot-password" && (
        <ForgotPasswordPage onBackToLogin={() => setCurrentPage("login")} />
      )}
    </div>
  );
}