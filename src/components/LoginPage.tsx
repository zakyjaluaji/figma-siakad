import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface LoginPageProps {
  onForgotPassword: () => void;
  onLogin?: () => void;
}

export function LoginPage({
  onForgotPassword,
  onLogin,
}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sign in:", { email, password });
    // Untuk prototipe, langsung panggil onLogin
    if (onLogin) {
      onLogin();
    }
  };

  return (
    <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-72px)] py-12 px-4">
      <Card className="w-full max-w-md p-8 bg-white/95 backdrop-blur-sm shadow-xl">
        <h2 className="text-center text-gray-700 mb-8">
          Sign In
        </h2>

        <form onSubmit={handleSignIn} className="space-y-6">
          <div>
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <Input
              type="password"
              placeholder="Kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full"
            />
            <div className="mt-2 text-right">
              <button
                type="button"
                className="text-blue-500 hover:text-blue-600 text-sm"
                onClick={onForgotPassword}
              >
                Lupa kata sandi?
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600"
          >
            Sign in
          </Button>

          <p className="text-center text-sm text-gray-600">
            Dengan mendaftar, Anda menyetujui{" "}
            <a
              href="#"
              className="text-blue-500 hover:text-blue-600"
            >
              Syarat dan Ketentuan
            </a>{" "}
            &{" "}
            <a
              href="#"
              className="text-blue-500 hover:text-blue-600"
            >
              Kebijakan Privasi
            </a>{" "}
            kami
          </p>
        </form>
      </Card>
    </div>
  );
}