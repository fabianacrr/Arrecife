import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { toast } from "sonner";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  return (
    <section className="grid min-h-[calc(100svh-98px)] bg-cream lg:grid-cols-2">
      <div className="hidden overflow-hidden lg:block">
        <img
          loading="lazy"
          decoding="async"
          src={BRAND_ASSETS.copoMonster}
          alt="Copo Monster ArRECIFE"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center px-4 py-14 md:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-md">
          <span className="editorial-eyebrow text-brown">Área pessoal</span>
          <h1 className="mt-4 font-heading text-5xl font-normal leading-[0.95] md:text-7xl">
            {isRegister ? "Crie sua" : "Bem-vinda"}
            <br />
            <em className="font-normal">
              {isRegister ? "conta." : "de volta."}
            </em>
          </h1>
          <p className="mt-5 max-w-sm font-sans text-[10px] leading-5 text-ink/50 md:text-xs">
            Acompanhe pedidos, salve objetos e acesse suas informações.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (login(email, password)) {
                toast.success(
                  isRegister
                    ? "Conta criada com sucesso"
                    : "Login realizado com sucesso",
                );
                navigate("/conta");
              } else
                setError(
                  "Informe um e-mail válido e uma senha com pelo menos 6 caracteres.",
                );
            }}
            className="mt-9 grid gap-6"
          >
            <label className="font-sans text-[8px] font-semibold uppercase tracking-[0.12em]">
              E-mail
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 font-sans text-xs font-normal outline-none focus:border-brown"
              />
            </label>
            <label className="font-sans text-[8px] font-semibold uppercase tracking-[0.12em]">
              Senha
              <input
                required
                minLength={6}
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 font-sans text-xs font-normal outline-none focus:border-brown"
              />
            </label>
            {error && (
              <p className="font-sans text-[10px] text-brown">{error}</p>
            )}
            <button className="flex items-center justify-between bg-ink px-5 py-4 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-cream transition-colors duration-500 hover:bg-brown">
              {isRegister ? "Criar conta" : "Entrar"}{" "}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
          <div className="mt-7 flex items-center justify-between gap-4 font-sans text-[9px] text-ink/50">
            <button
              type="button"
              onClick={() => {
                setIsRegister((current) => !current);
                setError("");
              }}
              className="border-b border-ink/30 pb-1"
            >
              {isRegister ? "Já tenho uma conta" : "Criar uma conta"}
            </button>
            <Link to="/checkout" className="border-b border-ink/30 pb-1">
              Continuar como visitante
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
