import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Info,
  Languages,
  LogOut,
  MapPin,
  Palette,
  Shield,
  ShieldCheck,
  UserRound,
  Wallet,
  X,
} from 'lucide-react';

export default function UserSectionPage({
  page,
  onPageChange,
  onOpenWithdraw,
  onRequestLogout,
  balance = 0,
  balanceLabel,
  notice,
  onDismissNotice,
}) {
  if (page === 'settings') {
    return (
      <section className="user-section-page">
        <div className="page-heading">
          <span className="eyebrow">AKUN SAYA</span>
          <h1>Settings</h1>
          <p>Atur profil dan preferensi akunmu.</p>
        </div>
        <SettingsGroup title="Akun">
          <SettingsLink
            icon={UserRound}
            title="Profil"
            description="Nama, email, dan informasi akun"
            onClick={() => onPageChange('profile')}
          />
        </SettingsGroup>
        <SettingsGroup title="Preferensi">
          <SettingsUnavailable
            icon={Languages}
            title="Bahasa"
            description="Pengaturan bahasa aplikasi"
          />
          <SettingsUnavailable
            icon={Palette}
            title="Tema"
            description="Pengaturan tampilan aplikasi"
          />
        </SettingsGroup>
        <SettingsGroup title="Informasi">
          <SettingsUnavailable
            icon={BookOpen}
            title="Syarat & Ketentuan"
            description="Konten belum tersedia"
          />
          <SettingsUnavailable
            icon={Shield}
            title="Kebijakan Privasi"
            description="Konten belum tersedia"
          />
          <SettingsLink
            icon={Info}
            title="Tentang Lenteura"
            description="Informasi aplikasi"
            onClick={() => onPageChange('about')}
          />
        </SettingsGroup>
        <SettingsGroup title="Aksi akun">
          <button
            type="button"
            className="settings-menu-item settings-logout-item"
            onClick={onRequestLogout}
          >
            <span className="settings-menu-icon"><LogOut size={18} /></span>
            <span className="settings-menu-copy">
              <strong>Keluar</strong>
              <small>Keluar dari akun pada perangkat ini</small>
            </span>
          </button>
        </SettingsGroup>
      </section>
    );
  }

  if (page === 'about') {
    return (
      <section className="user-section-page about-page">
        <button
          type="button"
          className="settings-back"
          onClick={() => onPageChange('settings')}
        >
          <ArrowLeft size={16} /> Kembali ke Settings
        </button>
        <div className="page-heading">
          <span className="eyebrow">LENTEURA · CUANTABOX</span>
          <h1>Tentang Lenteura</h1>
          <p>Solusi digital untuk pengelolaan minyak jelantah.</p>
        </div>
        <div className="about-card">
          <span className="about-icon"><Info size={22} /></span>
          <h2>Lenteura</h2>
          <p>
            Lenteura membantu pengguna mengelola aktivitas penyetoran minyak
            jelantah melalui perangkat CuantaBox.
          </p>
        </div>
      </section>
    );
  }

  if (page === 'station') {
    return (
      <section className="user-section-page station-page">
        <div className="page-heading">
          <span className="eyebrow">LENTEURA · CUANTABOX</span>
          <h1>Temukan CuantaBox</h1>
          <p>Temukan lokasi untuk menyetorkan minyak jelantah.</p>
        </div>
        <div className="station-empty-state">
          <span className="station-empty-icon" aria-hidden="true">
            <MapPin size={24} />
          </span>
          <span className="station-state-label">DATA LOKASI BELUM TERSEDIA</span>
          <h2>Lokasi CuantaBox belum terhubung</h2>
          <p>
            Data lokasi yang terverifikasi belum tersedia. Peta, jarak, dan
            petunjuk arah akan ditampilkan setelah koordinat CuantaBox terhubung.
          </p>
        </div>
      </section>
    );
  }

  if (page === 'pocket') {
    const hasWithdrawalBalance = balance >= 10000;

    return (
      <section className="user-section-page pocket-page">
        <div className="page-heading">
          <span className="eyebrow">SALDO & PENARIKAN</span>
          <h1>Pocket</h1>
          <p>Kelola saldo dan proses penarikanmu.</p>
        </div>
        <section className="pocket-balance-card" aria-label="Saldo tersedia">
          <div className="pocket-balance-label">
            <Wallet size={16} />
            <span>SALDO TERSEDIA</span>
          </div>
          <strong>{balanceLabel}</strong>
          <p className={hasWithdrawalBalance ? '' : 'pocket-balance-low'}>
            {hasWithdrawalBalance
              ? 'Saldo yang dapat kamu ajukan untuk penarikan.'
              : 'Saldo belum mencapai minimum penarikan Rp10.000.'}
          </p>
          <button
            type="button"
            className="button button-primary"
            onClick={onOpenWithdraw}
          >
            Tarik saldo <ArrowRight size={16} />
          </button>
        </section>
        <div className="pocket-info-card">
          <span className="pocket-info-icon"><ShieldCheck size={18} /></span>
          <div>
            <strong>Pastikan data tujuan benar</strong>
            <p>Periksa kembali metode, nama, dan nomor tujuan sebelum mengajukan penarikan.</p>
          </div>
        </div>
        {notice && (
          <div className="toast" role="status">
            <CheckCircle2 size={18} />
            {notice}
            <button type="button" onClick={onDismissNotice} aria-label="Tutup">
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    );
  }

  return null;
}

function SettingsGroup({ title, children }) {
  return (
    <section className="settings-group">
      <h2>{title}</h2>
      <div className="settings-menu">{children}</div>
    </section>
  );
}

function SettingsLink({ icon: Icon, title, description, onClick }) {
  return (
    <button type="button" className="settings-menu-item" onClick={onClick}>
      <span className="settings-menu-icon"><Icon size={18} /></span>
      <span className="settings-menu-copy">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <ChevronRight className="settings-menu-chevron" size={18} />
    </button>
  );
}

function SettingsUnavailable({ icon: Icon, title, description }) {
  return (
    <div className="settings-menu-item settings-menu-placeholder" aria-disabled="true">
      <span className="settings-menu-icon"><Icon size={18} /></span>
      <span className="settings-menu-copy">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <span className="settings-unavailable-label">Belum tersedia</span>
    </div>
  );
}
