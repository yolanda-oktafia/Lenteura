import { useState } from "react";
import {
  AlertTriangle,
  Check,
  Clock3,
  Droplets,
  LayoutDashboard,
  LogOut,
  MapPin,
  PackageCheck,
  Search,
  Settings2,
  ShieldCheck,
  Users,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import Modal from "../components/common/Modal";
import { currentDateLabel, TransactionList } from "./UserDashboardPage";

const rupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
const dateLabel = (date) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

export default function AdminDashboardPage({
  devices,
  pickups,
  customers,
  onUpdatePickup,
  onLogout,
  onSwitchUser,
  error,
}) {
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [updating, setUpdating] = useState("");
  const [message, setMessage] = useState("");
  const [logoutOpen, setLogoutOpen] = useState(false);
  const warningCount = devices.filter(
    (device) => device.capacityPercentage >= 80,
  ).length;

  async function update(id, status, driver) {
    setUpdating(id);
    setMessage("");
    try {
      await onUpdatePickup(id, {
        status,
        ...(driver !== undefined ? { driver } : {}),
      });
      setMessage("Permohonan berhasil diperbarui.");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setUpdating("");
    }
  }

  const filteredPickups = pickups.filter((item) =>
    `${item.userName} ${item.address} ${item.id}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img
            src="/lenteura-mark.svg"
            alt="Lenteura"
            className="admin-brand-logo"
          />
          <span className="brand-wordmark admin-brand-wordmark">Lenteura</span>
        </div>{" "}
        <div className="admin-workspace">
          <span>
            <strong>Jakarta Region</strong>
            <small>Operations workspace</small>
          </span>
        </div>
        <span className="sidebar-label">MENU UTAMA</span>
        <nav className="sidebar-nav">
          <button
            className={tab === "overview" ? "selected" : ""}
            onClick={() => setTab("overview")}
          >
            <LayoutDashboard size={18} /> Ringkasan
          </button>
          <button
            className={tab === "devices" ? "selected" : ""}
            onClick={() => setTab("devices")}
          >
            <Droplets size={18} /> Perangkat CuantaBox{" "}
            <span className="nav-count">{devices.length}</span>
          </button>
          <button
            className={tab === "pickups" ? "selected" : ""}
            onClick={() => setTab("pickups")}
          >
            <PackageCheck size={18} /> Penjemputan{" "}
            {pickups.some((p) => p.status === "Menunggu persetujuan") && <i />}
          </button>
          <button onClick={() => setTab("customers")}>
            <Users size={18} /> Pelanggan
          </button>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-online">
            <span /> Semua sistem beroperasi
          </div>
          <button onClick={onSwitchUser}>
            <Settings2 size={18} /> Tampilan penyetor
          </button>
          <button onClick={() => setLogoutOpen(true)}>
            <LogOut size={18} /> Keluar
          </button>
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Admin Lenteura</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <b>/</b>
            <strong>
              {tab === "devices"
                ? "Perangkat CuantaBox"
                : tab === "pickups"
                  ? "Penjemputan"
                  : tab === "customers"
                    ? "Pelanggan"
                    : "Ringkasan"}
            </strong>
          </div>
          <div className="topbar-actions">
            <span className="live-pill">PEMANTAUAN PERANGKAT</span>
            <div className="admin-avatar">A</div>
          </div>
        </header>
        <div className="admin-content">
          {error && (
            <div className="admin-error">
              <AlertTriangle size={17} />
              {error}
            </div>
          )}
          {message && (
            <div className="admin-message">
              <Check size={16} />
              {message}
              <button onClick={() => setMessage("")}>
                <X size={14} />
              </button>
            </div>
          )}
          {tab === "customers" ? (
            <CustomerPanel customers={customers} />
          ) : (
            <>
              <div className="admin-page-heading">
                <div>
                  <span className="eyebrow">{currentDateLabel()}</span>
                  <h1>
                    {tab === "devices"
                      ? "Perangkat CuantaBox"
                      : tab === "pickups"
                        ? "Kelola Penjemputan"
                        : "Selamat pagi, Admin"}{" "}
                    <span>☀️</span>
                  </h1>
                  <p>
                    {tab === "overview"
                      ? "Berikut ringkasan operasional Lenteura hari ini."
                      : "Pantau dan kelola operasional CuantaBox."}
                  </p>
                </div>
              </div>
              <div className="admin-stat-grid">
                <AdminStat
                  label="Total perangkat"
                  value={devices.length}
                  suffix="unit"
                  icon={<Droplets size={20} />}
                  tone="blue"
                  trend="Semua lokasi"
                />
                <AdminStat
                  label="Perangkat online"
                  value={
                    devices.filter(
                      (device) => device.connectionStatus === "ONLINE",
                    ).length
                  }
                  suffix={`/ ${devices.length}`}
                  icon={<Wifi size={20} />}
                  tone="green"
                  trend="Terhubung ke jaringan"
                />
                <AdminStat
                  label="Perlu perhatian"
                  value={warningCount}
                  suffix="unit"
                  icon={<AlertTriangle size={20} />}
                  tone="orange"
                  trend="Kapasitas ≥ 80%"
                />
                <AdminStat
                  label="Permintaan jemput"
                  value={pickups.length}
                  suffix="permintaan"
                  icon={<PackageCheck size={20} />}
                  tone="red"
                  trend={`${pickups.filter((p) => p.status === "Menunggu persetujuan").length} menunggu persetujuan`}
                />
              </div>
              {(tab === "overview" || tab === "devices") && (
                <section className="admin-panel device-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Status perangkat CuantaBox</h2>
                      <p>
                        Pemantauan kapasitas tangki berdasarkan data terakhir
                      </p>
                    </div>
                    <span className="updated-label">
                      Data terakhir perangkat
                    </span>
                  </div>
                  <div className="device-grid">
                    {devices.map((device) => (
                      <DeviceCard key={device.id} device={device} />
                    ))}
                  </div>
                  <div className="capacity-legend">
                    <span>
                      <i className="legend-normal" /> Normal &lt;80%
                    </span>
                    <span>
                      <i className="legend-warning" /> Hampir penuh ≥80%
                    </span>
                    <span>
                      <i className="legend-full" /> Penuh ≥95%
                    </span>
                  </div>
                </section>
              )}
              {(tab === "overview" || tab === "pickups") && (
                <section className="admin-panel pickup-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Permintaan penjemputan</h2>
                      <p>Penjemputan setoran minyak lebih dari 10 liter</p>
                    </div>
                    <div className="table-toolbar">
                      <label className="search-box">
                        <Search size={16} />
                        <input
                          placeholder="Cari pelanggan…"
                          value={search}
                          onChange={(event) => setSearch(event.target.value)}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="pickup-table-wrap">
                    <table className="pickup-table">
                      <thead>
                        <tr>
                          <th>PELANGGAN</th>
                          <th>VOLUME & ESTIMASI</th>
                          <th>JADWAL JEMPUT</th>
                          <th>STATUS</th>
                          <th>PETUGAS</th>
                          <th>AKSI</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPickups.map((pickup) => (
                          <tr key={pickup.id}>
                            <td>
                              <div className="customer-cell">
                                <div className="table-avatar">
                                  {pickup.userName?.slice(0, 1) || "P"}
                                </div>
                                <div>
                                  <strong>
                                    {pickup.userName || "Pelanggan"}
                                  </strong>
                                  <span>{pickup.id}</span>
                                </div>
                              </div>
                              <div className="table-address">
                                <MapPin size={13} />
                                {pickup.address}
                              </div>
                            </td>
                            <td>
                              <strong>{pickup.estimatedLiters} liter</strong>
                              <span className="table-subtext">
                                {rupiah(pickup.estimatedReward)} estimasi
                              </span>
                            </td>
                            <td>
                              <strong>{dateLabel(pickup.scheduledAt)}</strong>
                              <span className="table-subtext">
                                Penjemputan gratis
                              </span>
                            </td>
                            <td>
                              <span
                                className={`status-badge ${statusClass(pickup.status)}`}
                              >
                                <i />
                                {pickup.status}
                              </span>
                            </td>
                            <td>
                              {pickup.driver ? (
                                <span className="driver-tag">
                                  {pickup.driver}
                                </span>
                              ) : (
                                <select
                                  className="driver-select"
                                  defaultValue=""
                                  onChange={(event) =>
                                    update(
                                      pickup.id,
                                      undefined,
                                      event.target.value,
                                    )
                                  }
                                  disabled={updating === pickup.id}
                                >
                                  <option value="">Tugaskan</option>
                                  <option>Budi Santoso</option>
                                  <option>Siti Rahma</option>
                                  <option>Andi Wijaya</option>
                                </select>
                              )}
                            </td>
                            <td>
                              <PickupActions
                                pickup={pickup}
                                onUpdate={update}
                                updating={updating === pickup.id}
                              />
                            </td>
                          </tr>
                        ))}
                        {!filteredPickups.length && (
                          <tr>
                            <td className="empty-table" colSpan="6">
                              Tidak ada permintaan yang cocok.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div className="table-footer">
                    Menampilkan <strong>{filteredPickups.length}</strong> dari{" "}
                    <strong>{pickups.length}</strong> permintaan
                  </div>
                </section>
              )}
            </>
          )}
          <footer className="admin-footer">
            <span>© 2026 Lenteura · CuantaBox</span>
            <span>
              <i /> Sistem beroperasi normal
            </span>
          </footer>
        </div>
      </main>
      {logoutOpen && (
        <Modal title="Keluar dari akun?" onClose={() => setLogoutOpen(false)}>
          <div className="logout-confirmation">
            <p>
              Apakah kamu yakin ingin keluar dari akun Lenteura pada perangkat
              ini?
            </p>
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
                onClick={onLogout}
              >
                Keluar
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function AdminStat({ label, value, suffix, icon, tone, trend }) {
  return (
    <div className="admin-stat-card">
      <div className={`admin-stat-icon ${tone}`}>{icon}</div>
      <span className="admin-stat-label">{label}</span>
      <div className="admin-stat-value">
        {value}
        <small>{suffix}</small>
      </div>
      <span className="admin-stat-trend">{trend}</span>
    </div>
  );
}

function DeviceCard({ device }) {
  const critical = device.capacityPercentage >= 95;
  const warning = device.capacityPercentage >= 80 && !critical;
  return (
    <article
      className={`device-card ${critical ? "device-critical" : warning ? "device-warning" : ""}`}
    >
      <div className="device-card-top">
        <div
          className={`device-icon ${critical ? "icon-critical" : warning ? "icon-warning" : ""}`}
        >
          <Droplets size={19} />
        </div>
        <span
          className={`connection-status ${device.connectionStatus === "ONLINE" ? "is-online" : "is-offline"}`}
        >
          {device.connectionStatus === "ONLINE" ? (
            <Wifi size={13} />
          ) : (
            <WifiOff size={13} />
          )}
          {device.connectionStatus === "ONLINE" ? "Online" : "Offline"}
        </span>
      </div>
      <div className="device-name">
        <h3>{device.name}</h3>
        <span>{device.id}</span>
      </div>
      <p className="device-location">
        <MapPin size={14} />
        {device.locationName}
      </p>
      <div className="capacity-label">
        <span>KAPASITAS TANGKI</span>
        <strong
          className={critical ? "text-critical" : warning ? "text-warning" : ""}
        >
          {device.capacityPercentage}%
        </strong>
      </div>
      <div className="capacity-track">
        <div
          className={`capacity-fill ${critical ? "fill-critical" : warning ? "fill-warning" : ""}`}
          style={{ width: `${device.capacityPercentage}%` }}
        />
      </div>
      <div className="device-meta">
        <span>
          <strong>{device.weightKg} kg</strong> berat terukur
        </span>
        <span>
          {device.capacityPercentage >= 80 ? (
            <AlertTriangle size={14} />
          ) : (
            <Check size={14} />
          )}
          {critical
            ? "Perlu dikosongkan"
            : warning
              ? "Hampir penuh"
              : "Beroperasi normal"}
        </span>
      </div>
      <div className="device-card-footer">
        <span>
          <Clock3 size={13} /> Update{" "}
          {new Intl.DateTimeFormat("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date(device.lastUpdated))}
        </span>
      </div>
    </article>
  );
}

function PickupActions({ pickup, onUpdate, updating }) {
  if (pickup.status === "Menunggu persetujuan")
    return (
      <div className="action-buttons">
        <button
          className="approve-button"
          disabled={updating}
          onClick={() => onUpdate(pickup.id, "Disetujui")}
        >
          Setujui
        </button>
        <button
          className="reject-button"
          disabled={updating}
          onClick={() => onUpdate(pickup.id, "Ditolak")}
        >
          Tolak
        </button>
      </div>
    );
  if (pickup.status === "Disetujui")
    return (
      <button
        className="progress-button"
        disabled={updating}
        onClick={() => onUpdate(pickup.id, "Dalam perjalanan")}
      >
        Mulai jemput
      </button>
    );
  if (pickup.status === "Dalam perjalanan")
    return (
      <button
        className="complete-button"
        disabled={updating}
        onClick={() => onUpdate(pickup.id, "Selesai")}
      >
        Selesaikan
      </button>
    );
  return null;
}

function statusClass(status) {
  if (status === "Menunggu persetujuan") return "status-pending";
  if (status === "Disetujui") return "status-approved";
  if (status === "Dalam perjalanan") return "status-transit";
  if (status === "Selesai") return "status-complete";
  return "status-rejected";
}

function CustomerPanel({ customers }) {
  return (
    <section className="admin-panel customer-placeholder">
      <div className="panel-heading">
        <div>
          <h2>Pelanggan terdaftar</h2>
          <p>Ringkasan akun penyetor pada platform</p>
        </div>
        <span className="status-badge status-approved">
          {customers.length} pelanggan
        </span>
      </div>
      {customers.length ? (
        <div className="customer-list">
          {customers.map((customer) => (
            <div className="customer-row" key={customer.id}>
              <div className="table-avatar">{customer.name.slice(0, 1)}</div>
              <div className="customer-info">
                <strong>{customer.name}</strong>
                <span>
                  {customer.email}
                  {customer.phone ? ` · ${customer.phone}` : ""}
                </span>
              </div>
              <div className="customer-balance">
                <strong>{rupiah(customer.balance)}</strong>
                <span>{customer.totalLiters} liter disetor</span>
              </div>
              <span className="customer-pickups">
                {customer.pickupCount} jemput
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">Belum ada pelanggan yang terdaftar.</div>
      )}
    </section>
  );
}
