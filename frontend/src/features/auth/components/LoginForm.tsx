/**
 * Login form component.
 */

import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Button, Input } from "@/components/ui";
import { getErrorMessage } from "@/services/api";
import { AlertCircle } from "lucide-react";

export function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login({ email, password });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Welcome back
        </h2>
        <p className="text-slate-500 mt-2">Sign in to your account</p>
      </div>

      {/* Error message */}
      {error && (
        <div
          className="
            flex items-center gap-3 p-4 rounded-lg 
            bg-red-50 border border-red-100 text-red-700 text-sm
            animate-fade-in-down
          "
          role="alert"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form fields */}
      <div className="space-y-5">
        <div className="animate-fade-in-up stagger-1">
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@hrms.com"
            required
            autoComplete="email"
          />
        </div>

        <div className="animate-fade-in-up stagger-2">
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
        </div>
      </div>

      {/* Submit button */}
      <div className="animate-fade-in-up stagger-3">
        <Button
          type="submit"
          className="w-full"
          size="lg"
          isLoading={isLoading}
          disabled={!email || !password}
        >
          Sign in
        </Button>
      </div>

      {/* Demo credentials hint */}
      <div className="animate-fade-in stagger-4">
        <div className="text-center text-sm text-slate-500 p-3 bg-slate-50 rounded-lg border border-slate-100">
          <span className="text-slate-400">Demo:</span>{" "}
          <span className="font-medium text-slate-600">admin@hrms.com</span>
          {" / "}
          <span className="font-medium text-slate-600">admin123</span>
        </div>
      </div>
    </form>
  );
}
