import { useState } from 'react';
import {
  ArrowDownLeft, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Clock3, Droplets,
  LogOut, Mail, MapPin, Phone, Search, ShieldCheck, UserRound, Wallet, X
} from 'lucide-react';
import Modal from '../components/common/Modal';
import PickupForm from '../components/user/PickupForm';
import UserSectionPage from './UserSectionPage';

const rupiah = (amount) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
const dateLabel = (date) => new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date));
const dateTimeLabel = (date) => new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date));
export const currentDateLabel = () => new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date()).toLocaleUpperCase('id-ID');
const transactionTypeLabel = (type) => type === 'DEPOSIT' ? 'Setoran' : type === 'WITHDRAWAL' ? 'Penarikan' : type || 'Transaksi';

function transactionStatusClass(status) {
  const normalizedStatus = status?.toLocaleLowerCase('id-ID') || '';
  if (normalizedStatus.includes('berhasil')) return 'transaction-status-success';
  if (normalizedStatus.includes('diproses')) return 'transaction-status-pending';
  if (normalizedStatus.includes('gagal')) return 'transaction-status-failed';
  return '';
}

function withdrawalAmountError(value, balance) {
  if (!value) return 'Masukkan nominal penarikan.';
  const amount = Number(value);
  if (!Number.isInteger(amount)) return 'Nominal penarikan harus berupa angka bulat.';
  if (amount < 10000) return 'Minimum penarikan adalah Rp10.000.';
  if (amount > balance) return 'Saldo tidak mencukupi.';
  if ((amount - 10000) % 1000 !== 0) return 'Nominal penarikan harus dalam kelipatan Rp1.000.';
  return '';
}

function withdrawalDetailsError(destination, accountName, accountNumber) {
  if (!destination || !accountName) return 'Tujuan dan nama pemilik akun wajib diisi.';
  if (!/^[\d\s-]{5,24}$/.test(String(accountNumber || ''))) {
    return 'Masukkan nomor rekening atau nomor HP yang valid.';
  }
  return '';
}

export default function UserDashboardPage({
  dashboard,
  pickups,
  page,
  onPageChange,
  onWithdraw,
  onPickup,
  onLogout,
  onDismissNotice,
  onSwitchAdmin,
  notice,
  dashboardLoading = false,
  dashboardError = '',
}) {
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [destination, setDestination] = useState('GoPay');
  const [accountName, setAccountName] = useState(dashboard?.user?.name || '');
  const [accountNumber, setAccountNumber] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [pickupError, setPickupError] = useState('');
  const [logoutOpen, setLogoutOpen] = useState(false);
  const availableBalance = Number(dashboard?.balance || 0);
  const profileUser = dashboard?.user || {};
  const userInitial = profileUser.name?.trim()?.slice(0, 1).toLocaleUpperCase('id-ID') || '?';
  const roleLabel = profileUser.role === 'ADMIN'
    ? 'Administrator'
    : profileUser.role === 'USER'
      ? 'Pengguna'
      : 'Tidak tersedia';

  function openWithdraw() {
    setError('');
    setWithdrawOpen(true);
  }

  async function submitWithdraw(event) {
    event.preventDefault();
    const amountError = withdrawalAmountError(amount, availableBalance);
    if (amountError) {
      setError(amountError);
      return;
    }
    const detailsError = withdrawalDetailsError(destination, accountName, accountNumber);
    if (detailsError) {
      setError(detailsError);
      return;
    }

    setBusy(true);
    setError('');
    try {
      await onWithdraw({ amount: Number(amount), destination, accountName, accountNumber });
      setWithdrawOpen(false);
      setAmount('');
      setAccountNumber('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function submitPickup(payload) {
    try {
      await onPickup({
        ...payload,
        scheduledAt: `${payload.scheduledAt}T${payload.time}:00`
      });
      onPageChange('home');
      setPickupError('');
    }
    catch (err) { setPickupError(err.message); }
  }

  const withdrawalModal = withdrawOpen && (
    <WithdrawalModal
      balance={availableBalance}
      amount={amount}
      destination={destination}
      accountName={accountName}
      accountNumber={accountNumber}
      busy={busy}
      error={error}
      onAmountChange={(value) => {
        setAmount(value);
        setError(value ? withdrawalAmountError(value, availableBalance) : '');
      }}
      onDestinationChange={(value) => {
        setDestination(value);
        setError('');
      }}
      onAccountNameChange={(value) => {
        setAccountName(value);
        setError('');
      }}
      onAccountNumberChange={(value) => {
        setAccountNumber(value);
        setError('');
      }}
      onClose={() => setWithdrawOpen(false)}
      onSubmit={submitWithdraw}
    />
  );

  const logoutModal = logoutOpen && (
    <Modal title="Keluar dari akun?" onClose={() => setLogoutOpen(false)}>
      <div className="logout-confirmation">
        <p>Apakah kamu yakin ingin keluar dari akun Lenteura pada perangkat ini?</p>
      </div>
      <div className="logout-confirm-actions">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => setLogoutOpen(false)}
        >
          Batal
        </button>
        <button
          type="button"
          className="button button-primary"
          onClick={() => {
            onLogout();
            setLogoutOpen(false);
          }}
        >
          Keluar
        </button>
      </div>
    </Modal>
  );

  if (page === 'pickup') return <PickupForm onBack={() => onPageChange('home')} onSubmit={submitPickup} error={pickupError} />;
  if (page === 'pocket') {
    return (
      <>
        <UserSectionPage
          page={page}
          balance={availableBalance}
          balanceLabel={rupiah(availableBalance)}
          notice={notice}
          onDismissNotice={onDismissNotice}
          onOpenWithdraw={openWithdraw}
        />
        {withdrawalModal}
      </>
    );
  }
  if (page === 'station' || page === 'settings' || page === 'about') {
    return (
      <>
        <UserSectionPage
          page={page}
          onPageChange={onPageChange}
          onRequestLogout={() => setLogoutOpen(true)}
        />
        {logoutModal}
      </>
    );
  }
  if (page === 'profile') return (
    <>
      <section className="profile-page">
        <button
          type="button"
          className="settings-back"
          onClick={() => onPageChange('settings')}
        >
          <ArrowLeft size={16} /> Kembali ke Settings
        </button>
        <div className="page-heading">
          <span className="eyebrow">AKUN SAYA</span>
          <h1>Profil</h1>
          <p>Informasi akun yang terhubung dengan Lenteura.</p>
        </div>
        <div className="profile-card profile-overview">
          <div className="avatar">{profileUser.name?.slice(0, 1) || '—'}</div>
          <div className="profile-overview-copy">
            <h2>{profileUser.name || 'Nama belum tersedia'}</h2>
            <span className="profile-role-badge">{roleLabel}</span>
          </div>
        </div>
        <section className="profile-details" aria-label="Informasi akun">
          <h2>Informasi akun</h2>
          <div className="profile-detail-row">
            <Mail size={17} />
            <div><span>Email</span><strong>{profileUser.email || 'Belum tersedia'}</strong></div>
          </div>
          <div className="profile-detail-row">
            <Phone size={17} />
            <div><span>Nomor telepon</span><strong>{profileUser.phone || 'Belum ditambahkan'}</strong></div>
          </div>
          <div className="profile-detail-row">
            <Wallet size={17} />
            <div><span>Saldo Lenteura</span><strong>{rupiah(dashboard?.balance || 0)}</strong></div>
          </div>
        </section>
        <div className="profile-menu">
          <button type="button" onClick={onSwitchAdmin}>
            <UserRound size={17} />
            <span>Buka Dashboard Admin</span>
            <ChevronRight size={18} />
          </button>
          <button
            type="button"
            className="logout-row"
            onClick={() => setLogoutOpen(true)}
          >
            <LogOut size={17} />
            <span>Keluar dari akun</span>
          </button>
        </div>
        <div className="profile-note">Informasi profil ditampilkan read-only; pengubahan profil belum tersedia.</div>
      </section>
      {logoutModal}
    </>
  );
  if (page === 'history') return (
    <ActivityHistoryPage
      transactions={dashboard?.transactions || []}
      totalLiters={dashboard?.totalLiters || 0}
      pickups={pickups}
      loading={dashboardLoading}
      error={dashboardError}
    />
  );

  return (
    <div className="user-home">
      <header className="user-header">
        <div className="small-brand">
          <img className="user-header-logo" src="/lenteura-mark.svg" alt="" aria-hidden="true" />
          <span className="brand-wordmark">Lenteura</span>
        </div>
        <button
          type="button"
          className="welcome-avatar user-header-avatar"
          onClick={() => onPageChange('profile')}
          aria-label={`Buka profil ${profileUser.name || 'pengguna'}`}
        >
          {userInitial}
        </button>
      </header>
      <div className="welcome-row"><div><span className="eyebrow">{currentDateLabel()}</span><h1>Hai, {dashboard?.user?.name?.split(' ')[0] || 'Sahabat'} <span>👋</span></h1><p>Siap ubah jelantah jadi energi?</p></div></div>
      <section className="balance-card">
        <div className="balance-card-top"><span><Wallet size={15} /> SALDO E-WALLET</span><span className="balance-chip">● Aktif</span></div>
        <strong>{rupiah(dashboard?.balance || 0)}</strong>
        <div className="balance-card-bottom"><span>Terus kumpulkan saldo dari minyak bekasmu</span><button type="button" onClick={() => onPageChange('pocket')}>Tarik saldo <ArrowUpRight size={15} /></button></div>
        <img className="balance-watermark" src="/lenteura-mark.svg" alt="" aria-hidden="true" />
      </section>
      <div className="impact-row">
        <div className="impact-card"><div className="impact-icon cyan-bg"><Droplets size={18} /></div><span>Total minyak disetor</span><strong>{dashboard?.totalLiters || 0} <small>liter</small></strong></div>
        <div className="impact-card"><div className="impact-icon lime-bg"><ArrowDownLeft size={18} /></div><span>Setara saldo</span><strong>{rupiah((dashboard?.totalLiters || 0) * 6000)}</strong></div>
      </div>
      <div className="section-title"><h2>Mulai setor</h2><span className="how-much">Rp6.000 / liter</span></div>
      <button type="button" className="dropoff-card" onClick={() => onPageChange('station')}>
        <div className="dropoff-icon"><MapPin size={20} /></div><div><strong>Gunakan CuantaBox terdekat</strong><span>Temukan lokasi & setor kapan saja</span></div><ChevronRight size={19} />
      </button>
      <button type="button" className="pickup-promo" onClick={() => { setPickupError(''); onPageChange('pickup'); }}>
        <div className="pickup-promo-art"><div><Droplets size={24} /></div><span>✦</span></div>
        <div className="pickup-promo-copy"><span className="pickup-kicker">PRAKTIS TANPA KELUAR RUMAH</span><strong>Punya minyak lebih dari 10L?</strong><p>Jadwalkan penjemputan gratis.</p><span className="promo-link">Jemput minyakku <ArrowRight size={15} /></span></div>
      </button>
      {pickupError && <div className="inline-error">{pickupError}</div>}
      <div className="section-title recent-title"><h2>Aktivitas terbaru</h2><button type="button" onClick={() => onPageChange('history')}>Lihat semua <ArrowRight size={14} /></button></div>
      <TransactionList
        transactions={(dashboard?.transactions || []).slice(0, 2)}
        loading={dashboardLoading}
        error={dashboardError}
      />
      <div className="responsible-note"><ShieldCheck size={16} /><span>Pastikan minyak sudah dingin dan tidak bercampur air.</span></div>
      {notice && <div className="toast"><CheckCircle2 size={18} />{notice}<button type="button" onClick={onDismissNotice} aria-label="Tutup"><X size={14} /></button></div>}
      {withdrawalModal}
    </div>
  );
}

function WithdrawalModal({
  balance,
  amount,
  destination,
  accountName,
  accountNumber,
  busy,
  error,
  onAmountChange,
  onDestinationChange,
  onAccountNameChange,
  onAccountNumberChange,
  onClose,
  onSubmit,
}) {
  return (
    <Modal title="Tarik saldo" onClose={onClose}>
      <form className="modal-form withdrawal-form" noValidate onSubmit={onSubmit}>
        <div className="withdraw-balance">
          <span>Saldo tersedia</span>
          <strong>{rupiah(balance)}</strong>
        </div>
        <label className="field-label" htmlFor="withdraw-amount">Nominal penarikan</label>
        <div className="currency-input withdrawal-amount-input">
          <span aria-hidden="true">Rp</span>
          <input
            id="withdraw-amount"
            type="number"
            min="10000"
            max={balance}
            step="1000"
            inputMode="numeric"
            placeholder="10.000"
            required
            value={amount}
            onChange={(event) => onAmountChange(event.target.value)}
            aria-describedby="withdraw-amount-hint"
          />
        </div>
        <label className="field-label" htmlFor="destination">Kirim ke</label>
        <select
          id="destination"
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
        >
          <option>GoPay</option>
          <option>OVO</option>
          <option>DANA</option>
          <option>Bank BRI</option>
          <option>Bank Mandiri</option>
          <option>Bank BCA</option>
        </select>
        <label className="field-label" htmlFor="account-name">Nama pemilik akun</label>
        <input
          id="account-name"
          autoComplete="name"
          value={accountName}
          onChange={(event) => onAccountNameChange(event.target.value)}
          required
        />
        <label className="field-label" htmlFor="account-number">Nomor rekening / nomor HP</label>
        <input
          id="account-number"
          inputMode="numeric"
          autoComplete="off"
          pattern="[\d\s-]{5,24}"
          placeholder="Contoh: 0812 3456 7890"
          value={accountNumber}
          onChange={(event) => onAccountNumberChange(event.target.value)}
          required
        />
        {error && <div className="inline-error withdrawal-form-error" role="alert">{error}</div>}
        <p className="modal-hint" id="withdraw-amount-hint">
          <Clock3 size={14} />
          Dana diproses dalam 1×24 jam. Minimum penarikan Rp10.000.
        </p>
        <button className="button button-primary button-block" disabled={busy}>
          {busy ? 'Memproses…' : 'Konfirmasi penarikan'}
        </button>
      </form>
    </Modal>
  );
}

function ActivityHistoryPage({ transactions, totalLiters, pickups, loading, error }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID');
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesStatus = statusFilter === 'all'
      || transaction.status?.toLocaleLowerCase('id-ID') === statusFilter.toLocaleLowerCase('id-ID');
    const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
    const searchableText = [
      transaction.id,
      transaction.description,
      transaction.type,
      transactionTypeLabel(transaction.type),
      transaction.status,
      transaction.amount,
      rupiah(transaction.amount),
      transaction.date,
      transaction.date ? dateTimeLabel(transaction.date) : '',
      transaction.liters ? `${transaction.liters} liter` : '',
    ].filter(Boolean).join(' ').toLocaleLowerCase('id-ID');
    return matchesStatus && matchesType && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
  const hasActiveFilters = Boolean(normalizedQuery) || statusFilter !== 'all' || typeFilter !== 'all';

  function resetFilters() {
    setQuery('');
    setStatusFilter('all');
    setTypeFilter('all');
  }

  return (
    <section className="history-page">
      <div className="page-heading">
        <span className="eyebrow">JEJAK KEBAIKANMU</span>
        <h1>Riwayat Aktivitas</h1>
        <p>Lihat setoran dan transaksi saldomu di sini.</p>
      </div>
      {loading || error ? (
        <div className="history-data-state" role={error ? 'alert' : 'status'} aria-live="polite">
          {error ? 'Riwayat aktivitas belum dapat dimuat. Coba lagi sebentar lagi.' : 'Memuat riwayat aktivitas…'}
        </div>
      ) : (
        <>
      <div className="history-summary">
        <div><span>Total terkumpul</span><strong>{totalLiters} <small>liter</small></strong></div>
        <Droplets size={26} />
      </div>
      <div className="history-controls">
        <label className="history-search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Cari transaksi"
            placeholder="Cari transaksi, tanggal, nominal..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="history-filters">
          <label className="history-filter">
            <span>Jenis transaksi</span>
            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">Semua jenis</option>
              <option value="DEPOSIT">Setoran</option>
              <option value="WITHDRAWAL">Penarikan</option>
            </select>
          </label>
          <label className="history-filter">
            <span>Status</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">Semua status</option>
              <option value="Berhasil">Berhasil</option>
              <option value="Diproses">Diproses</option>
              <option value="Gagal">Gagal</option>
            </select>
          </label>
        </div>
      </div>
      <div className="section-title history-list-heading">
        <h2>Transaksi</h2>
        <div className="history-list-actions">
          <span>{hasActiveFilters ? `${filteredTransactions.length} dari ${transactions.length}` : `${transactions.length}`} transaksi</span>
          {hasActiveFilters && <button type="button" className="history-reset" onClick={resetFilters}>Hapus filter</button>}
        </div>
      </div>
      {filteredTransactions.length ? (
        <TransactionList
          transactions={filteredTransactions}
          showTime
          onSelect={setSelectedTransaction}
        />
      ) : (
        <div className="history-empty-state">
          <span className="history-empty-icon"><Search size={21} /></span>
          <h2>{transactions.length ? 'Tidak ada hasil' : 'Belum ada transaksi'}</h2>
          <p>
            {transactions.length
              ? 'Coba ubah kata kunci atau filter untuk menemukan transaksi.'
              : 'Transaksi akan tampil di sini setelah kamu mulai beraktivitas.'}
          </p>
        </div>
      )}
      {pickups?.length > 0 && (
        <>
          <div className="section-title history-subtitle"><h2>Penjemputan</h2></div>
          <PickupList pickups={pickups} />
        </>
      )}
      {selectedTransaction && (
        <TransactionDetailModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
        </>
      )}
    </section>
  );
}

function TransactionDetailModal({ transaction, onClose }) {
  const isDeposit = transaction.type === 'DEPOSIT';
  const statusClass = transactionStatusClass(transaction.status);

  return (
    <Modal title="Detail transaksi" onClose={onClose}>
      <div className="transaction-detail">
        <div className="transaction-detail-summary">
          <span>{transactionTypeLabel(transaction.type)}</span>
          <strong className={isDeposit ? 'positive' : ''}>
            {isDeposit ? '+' : ''}{rupiah(transaction.amount)}
          </strong>
        </div>
        <dl>
          {transaction.id && <div><dt>ID transaksi</dt><dd>{transaction.id}</dd></div>}
          {transaction.description && <div><dt>Keterangan</dt><dd>{transaction.description}</dd></div>}
          {transaction.date && <div><dt>Tanggal & waktu</dt><dd>{dateTimeLabel(transaction.date)}</dd></div>}
          {isDeposit && transaction.liters > 0 && <div><dt>Jumlah minyak</dt><dd>{transaction.liters} liter</dd></div>}
          <div>
            <dt>Status</dt>
            <dd><span className={`transaction-status ${statusClass}`}>{transaction.status}</span></dd>
          </div>
        </dl>
      </div>
    </Modal>
  );
}

export function TransactionList({ transactions, onSelect, showTime = false, loading = false, error = '' }) {
  if (loading) return <div className="empty-state" role="status">Memuat aktivitas…</div>;
  if (error) return <div className="empty-state" role="alert">Aktivitas belum dapat dimuat.</div>;
  if (!transactions.length) return <div className="empty-state">Belum ada transaksi. Yuk, mulai setor minyakmu!</div>;
  return <div className="transaction-list">{transactions.map((transaction) => {
    const isDeposit = transaction.type === 'DEPOSIT';
    const date = transaction.date && (showTime ? dateTimeLabel(transaction.date) : dateLabel(transaction.date));
    const row = (
      <>
        <div className={`transaction-icon ${isDeposit ? 'deposit-icon' : 'withdraw-icon'}`}>{isDeposit ? <ArrowDownLeft size={19} /> : <ArrowUpRight size={19} />}</div>
        <div className="transaction-info">
          <strong>{transaction.description || transactionTypeLabel(transaction.type)}</strong>
          <span>{date}{isDeposit && transaction.liters ? ` · ${transaction.liters} liter` : ''}</span>
        </div>
        <div className="transaction-amount">
          <strong className={isDeposit ? 'positive' : ''}>{isDeposit ? '+' : ''}{rupiah(transaction.amount)}</strong>
          <span className={`transaction-status ${transactionStatusClass(transaction.status)}`}>{transaction.status}</span>
        </div>
        {onSelect && <ChevronRight className="transaction-row-chevron" size={16} aria-hidden="true" />}
      </>
    );
    return onSelect ? (
      <button
        type="button"
        className="transaction-row transaction-row-clickable"
        key={transaction.id}
        onClick={() => onSelect(transaction)}
      >
        {row}
      </button>
    ) : (
      <div className="transaction-row" key={transaction.id}>{row}</div>
    );
  })}</div>;
}

function PickupList({ pickups }) {
  return <div className="pickup-history">{pickups.map((pickup) => <div className="pickup-history-row" key={pickup.id}><div className="pickup-history-icon"><MapPin size={17} /></div><div><strong>{pickup.estimatedLiters} liter · {pickup.status}</strong><span>{dateLabel(pickup.scheduledAt)} · {pickup.address}</span></div></div>)}</div>;
}
