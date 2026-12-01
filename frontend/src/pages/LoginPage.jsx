import { useState } from "react";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";

export default function LoginPage({ onLogin, onRegister, busy, error }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const set = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    isRegistering ? onRegister(form) : onLogin(form.email, form.password);
  };

  return (
    <main className="login-screen">
      <div className="login-shell">
        <div className="brand-lockup">
          <span className="brand-wordmark login-brand-wordmark">Lenteura</span>
        </div>
        <div className="login-art">
          <img
            className="login-art-logo"
            src="/lenteura-logo.jpeg"
            alt=""
            aria-hidden="true"
          />
          <div className="art-caption">
            <span>♻</span> Ubah jelantah jadi energi baik
          </div>
        </div>
        <div className="login-copy">
          <span className="eyebrow">LENTEURA · CUANTABOX</span>
          <h1>
            Setor minyak,
            <br />
            untuk masa depan.
          </h1>
          <p>
            Minyak jelantahmu punya nilai. Setor dengan mudah, dapatkan saldo
            digital.
          </p>
        </div>
        <form className="login-form" onSubmit={submit}>
          {isRegistering && (
            <label className="login-input">
              <UserRound size={18} />
              <input
                name="name"
                placeholder="Nama lengkap"
                required
                value={form.name}
                onChange={set}
              />
            </label>
          )}
          <label className="login-input">
            <Mail size={18} />
            <input
              name="email"
              type="email"
              placeholder="Alamat email"
              required
              value={form.email}
              onChange={set}
            />
          </label>
          <label className="login-input">
            <LockKeyhole size={18} />
            <input
              name="password"
              type="password"
              placeholder="Kata sandi"
              minLength="6"
              required
              value={form.password}
              onChange={set}
            />
          </label>
          {error && <div className="inline-error">{error}</div>}
          <button
            className="button button-primary button-block"
            disabled={busy}
          >
            {busy ? "Mohon tunggu…" : isRegistering ? "Buat akun" : "Masuk"}{" "}
            <ArrowRight size={17} />
          </button>
        </form>
        <div className="login-toggle">
          {isRegistering ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
          <button onClick={() => setIsRegistering(!isRegistering)}>
            {isRegistering ? "Masuk" : "Daftar sekarang"}
          </button>
        </div>
        <div className="demo-login">
          <span>COBA DEMO</span>
          <div>
            <button onClick={() => onLogin("user@setorminyak.id", "demo123")}>
              Masuk sebagai penyetor
            </button>
            <button onClick={() => onLogin("admin@setorminyak.id", "demo123")}>
              Admin Lenteura
            </button>
          </div>
        </div>
        <p className="login-footnote">
          Dengan melanjutkan, kamu mendukung ekonomi sirkular Indonesia.
        </p>
      </div>
    </main>
  );
}
