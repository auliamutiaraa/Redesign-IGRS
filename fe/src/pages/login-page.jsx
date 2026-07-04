import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { AlertCircle, Eye, EyeOff, Gamepad2, ShieldCheck } from "lucide-react";
import { useAppContext } from "@/context/app-context";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

const RATING_BADGES = ["SU", "7+", "13+", "15+", "18+"];

export default function LoginPage() {
  const { login } = useAppContext();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Username dan password harus diisi");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    const success = await login(username, password);
    setLoading(false);
    if (success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError("Username atau password salah");
    }
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Brand Panel */}
      <div className="relative flex min-h-[40vh] items-center justify-center overflow-hidden bg-deep-teal px-6 py-12 lg:min-h-screen lg:w-2/5 lg:px-12">
        {/* Decorative elements */}
        <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
          <div className="absolute left-[10%] top-[12%] text-4xl font-light text-brand-purple/40 lg:text-6xl">x</div>
          <div className="absolute bottom-[20%] right-[15%] h-8 w-8 rotate-[-21deg] border-2 border-brand-red/30 lg:h-12 lg:w-12 lg:border-[3px]" />
          <div className="absolute right-[25%] top-[30%] h-6 w-6 rounded-full border-2 border-brand-gray/30 lg:h-10 lg:w-10 lg:border-[3px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex flex-col items-center gap-6 text-center lg:items-start lg:text-left"
        >
          <img
            src="/images/logo/logo.png"
            alt="IGRS"
            className="h-16 w-auto drop-shadow-lg lg:h-20"
          />

          <div>
            <h1 className="text-3xl font-extrabold leading-tight text-white lg:text-4xl">
              Portal Admin
              <br />
              <span className="text-brand-green">IGRS</span>
            </h1>
            <p className="mt-3 max-w-80 text-sm leading-relaxed text-white/70 lg:text-base">
              Kelola database rating game, pantau distribusi rating, dan perbarui konten klasifikasi game.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
            {RATING_BADGES.map((badge) => (
              <Badge key={badge} variant={badge}>
                {badge}
              </Badge>
            ))}
          </div>

          <div className="hidden items-center gap-2 text-xs text-white/50 lg:flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            Sistem Klasifikasi Permainan Interaktif Elektronik
          </div>
        </motion.div>
      </div>

      {/* Form Panel */}
      <div className="flex flex-1 items-center justify-center bg-background px-6 py-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-sm"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground">
              Selamat Datang
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Masuk untuk mengelola dashboard IGRS
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="username" className="text-xs font-bold uppercase tracking-widest text-foreground">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="h-12 rounded-xl border-border bg-white px-4 text-sm text-foreground shadow-sm placeholder:text-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-ring/30"
                autoComplete="username"
                autoFocus
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-foreground">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-12 w-full rounded-xl border-border bg-white px-4 pr-12 text-sm text-foreground shadow-sm placeholder:text-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-ring/30"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  tabIndex={-1}
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <Gamepad2 className="h-4 w-4 animate-spin" />
                  Memproses...
                </span>
              ) : (
                "Masuk Dashboard"
              )}
            </Button>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-xl bg-destructive/10 px-4 py-3"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
                <p className="text-xs font-medium text-destructive">{error}</p>
              </motion.div>
            )}
          </form>

          <p className="mt-8 text-center text-[10px] uppercase tracking-widest text-muted-foreground/60">
            &copy; Kementerian Komunikasi dan Digital RI
          </p>
        </motion.div>
      </div>
    </div>
  );
}
