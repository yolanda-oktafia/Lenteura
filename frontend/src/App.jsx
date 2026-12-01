import { useState } from "react";
import { api } from "./services/api";
import { useAuth } from "./hooks/useAuth";
import { useDashboard } from "./hooks/useDashboard";
import { useDevices } from "./hooks/useDevices";
import { usePickup } from "./hooks/usePickup";
import { useCustomers } from "./hooks/useCustomers";
import LoginPage from "./pages/LoginPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import BottomNav from "./components/layout/BottomNav";

export default function App() {
  const { session, signIn, signUp, signOut, checkingSession } = useAuth();
  const [page, setPage] = useState("home");
  const [busy, setBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const [notice, setNotice] = useState("");
  const isAdmin = session?.user?.role === "ADMIN";
  const {
    dashboard,
    refresh: refreshDashboard,
    error: dashboardError,
    loading: dashboardLoading,
  } = useDashboard(session?.token, Boolean(session && !isAdmin));
  const {
    devices,
    refresh: refreshDevices,
    error: deviceError,
  } = useDevices(session?.token, Boolean(isAdmin));
  const {
    pickups,
    refresh: refreshPickups,
    error: pickupError,
  } = usePickup(session?.token, Boolean(session));
  const { customers, error: customerError } = useCustomers(
    session?.token,
    Boolean(isAdmin),
  );

  async function handleAuth(action) {
    setBusy(true);
    setAuthError("");
    try {
      await action();
      setPage("home");
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function withdraw(payload) {
    await api.withdraw(session.token, payload);
    await refreshDashboard();
    setNotice("Penarikan saldo berhasil diajukan.");
    window.setTimeout(() => setNotice(""), 4000);
  }

  async function createPickup(payload) {
    await api.createPickup(session.token, payload);
    await refreshPickups();
    setNotice("Jadwal penjemputan berhasil dikirim.");
    window.setTimeout(() => setNotice(""), 4000);
  }

  async function updatePickup(id, payload) {
    await api.updatePickup(session.token, id, payload);
    await refreshPickups();
  }

  if (checkingSession)
    return <main className="session-loading" aria-label="Memuat sesi" />;
  if (!session)
    return (
      <LoginPage
        busy={busy}
        error={authError}
        onLogin={(email, password) => handleAuth(() => signIn(email, password))}
        onRegister={(details) => handleAuth(() => signUp(details))}
      />
    );

  if (isAdmin)
    return (
      <AdminDashboardPage
        devices={devices}
        pickups={pickups}
        customers={customers}
        error={deviceError || pickupError || customerError}
        onUpdatePickup={updatePickup}
        onLogout={signOut}
        onSwitchUser={() =>
          handleAuth(() => signIn("user@setorminyak.id", "demo123"))
        }
      />
    );

  const user = session.user;
  const currentDashboard = dashboard || {
    user,
    balance: user.balance || 0,
    totalLiters: user.totalLiters || 0,
    transactions: [],
  };
  return (
    <div className="mobile-app-shell">
      {(dashboardError || pickupError) && (
        <div className="mobile-error">{dashboardError || pickupError}</div>
      )}
      <UserDashboardPage
        dashboard={currentDashboard}
        pickups={pickups}
        page={page}
        onPageChange={setPage}
        dashboardLoading={dashboardLoading && !dashboard}
        dashboardError={!dashboard ? dashboardError : ""}
        onWithdraw={withdraw}
        onPickup={createPickup}
        onLogout={signOut}
        onDismissNotice={() => setNotice("")}
        onSwitchAdmin={() =>
          handleAuth(() => signIn("admin@setorminyak.id", "demo123"))
        }
        notice={notice}
      />
      <BottomNav page={page} onChange={setPage} />
    </div>
  );
}
