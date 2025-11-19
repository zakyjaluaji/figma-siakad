import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface ForgotPasswordPageProps {
  onBackToLogin: () => void;
}

export function ForgotPasswordPage({ onBackToLogin }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reset password for:", email);
    setIsSubmitted(true);
    // Nanti bisa ditambahkan logika kirim email reset password di sini
  };

  return (
    <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-72px)] py-12 px-4">
      <Card className="w-full max-w-md p-8 bg-white/95 backdrop-blur-sm shadow-xl">
        {!isSubmitted ? (
          <>
            <button
              onClick={onBackToLogin}
              className="flex items-center gap-2 text-blue-500 hover:text-blue-600 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Login
            </button>

            <h2 className="text-center text-gray-700 mb-4">
              Lupa Kata Sandi?
            </h2>

            <p className="text-center text-sm text-gray-600 mb-8">
              Masukkan email Anda dan kami akan mengirimkan link untuk mereset kata sandi
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600"
              >
                Kirim Link Reset
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="w-16 h-16 text-green-500" />
            </div>
            
            <h2 className="text-gray-700 mb-4">
              Email Terkirim!
            </h2>

            <p className="text-sm text-gray-600 mb-8">
              Kami telah mengirimkan link reset kata sandi ke <strong>{email}</strong>. 
              Silakan cek email Anda dan ikuti instruksi untuk mereset kata sandi.
            </p>

            <Button
              onClick={onBackToLogin}
              className="w-full bg-blue-500 hover:bg-blue-600"
            >
              Kembali ke Login
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
