import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";
import { useData } from "../../../services/useData";

const tints = ["bg-zest", "bg-pink", "bg-sky", "bg-sun", "bg-pink", "bg-sky", "bg-sun", "bg-zest", "bg-sky", "bg-deep text-white", "bg-zest"];
const panelClass = "rounded-3xl bg-white p-5 sm:p-6";
const inputClass = "rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";
const buttonClass = "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50";

function payload(value) {
  if (value?.data?.data !== undefined) return value.data.data;
  if (value?.data !== undefined && !value?.meta) return value.data;
  return value;
}

function rowsOf(value) {
  const data = payload(value);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function money(value) {
  const amount = Number(value);
  return Number.isFinite(amount) ? `₦${amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}` : "₦0";
}

function Status({ value }) {
  const label = String(value ?? "unknown").replaceAll("_", " ");
  const good = ["active", "paid", "completed", "accepted", "delivered"].includes(label.toLowerCase());
  const pending = ["pending", "needs review", "needs_review"].includes(label.toLowerCase());
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${good ? "bg-emerald-50 text-emerald-700" : pending ? "bg-amber-50 text-amber-700" : "bg-gray-100 text-gray-600"}`}>{label}</span>;
}

function Page({ title, subtitle, action, children }) {
  return <div className="mx-auto w-full max-w-[1500px] space-y-5 p-4 sm:p-6 lg:p-8"><header className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-[26px] font-extrabold leading-tight md:text-[40px]">{title}</h1><p className="mt-1 text-sm text-gray-500">{subtitle}</p></div>{action}</header>{children}</div>;
}

function DataState({ loading, error, empty, reload, children }) {
  if (loading) return <div className={`${panelClass} flex min-h-48 items-center justify-center gap-3 text-sm text-gray-500`}><Icon icon="lucide:loader-circle" className="animate-spin text-brand" width={20} />Loading admin data...</div>;
  if (error) return <div className={`${panelClass} flex min-h-48 flex-col items-center justify-center text-center`}><Icon icon="lucide:server-off" className="mb-3 text-rose-500" width={28} /><p className="font-semibold text-gray-800">{error.message || "Could not load admin data."}</p><button type="button" onClick={reload} className="mt-4 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold hover:bg-gray-50">Try again</button></div>;
  if (empty) return <div className={`${panelClass} flex min-h-40 items-center justify-center text-sm text-gray-500`}>No records found.</div>;
  return children;
}

function EmptyRows({ columns, children = "No records found." }) {
  return <tr><td colSpan={columns} className="px-4 py-10 text-center text-sm text-gray-500">{children}</td></tr>;
}

function ConfirmDialog({ title, message, busy, confirmLabel = "Confirm", onCancel, onConfirm }) {
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-deep/70 p-4 "><div role="dialog" aria-modal="true" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"><h2 className="text-lg font-bold text-gray-900">{title}</h2><p className="mt-2 text-sm leading-relaxed text-gray-600">{message}</p><div className="mt-6 flex justify-end gap-3"><button type="button" disabled={busy} onClick={onCancel} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 disabled:opacity-50">Cancel</button><button type="button" disabled={busy} onClick={onConfirm} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60">{busy ? "Working..." : confirmLabel}</button></div></div></div>;
}

function Table({ headers, children }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[700px] border-collapse text-left text-sm"><thead><tr className="border-b border-gray-100 text-xs font-semibold text-gray-500">{headers.map((header) => <th key={header} className="px-4 py-3">{header}</th>)}</tr></thead><tbody className="divide-y divide-gray-100">{children}</tbody></table></div>;
}

function Pagination({ page, pages, onChange }) {
  if (!pages || pages < 2) return null;
  return <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3 text-sm text-gray-500"><span>Page {page} of {pages}</span><div className="flex gap-2"><button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className="rounded-lg border border-gray-200 px-3 py-1.5 disabled:opacity-40">Previous</button><button type="button" disabled={page >= pages} onClick={() => onChange(page + 1)} className="rounded-lg border border-gray-200 px-3 py-1.5 disabled:opacity-40">Next</button></div></div>;
}

function TableFrame({ headers, children, empty, page, pages, onPageChange }) {
  return <div className={panelClass}><Table headers={headers}>{empty ? <EmptyRows columns={headers.length} /> : children}</Table>{pages > 1 && <Pagination page={page} pages={pages} onChange={onPageChange} />}</div>;
}

export function AdminOverview() {
  const state = useData(() => api.admin.stats(), []);
  const stats = payload(state.data) || {};
  const metrics = [
    ["Total users", stats.totalUsers], ["Farmers", stats.farmers], ["Buyers", stats.buyers], ["New users · 30 days", stats.newUsers ?? stats.newUsers30Days],
    ["Listings", stats.listings], ["Active listings", stats.activeListings], ["Offers", stats.offers], ["Pending offers", stats.pendingOffers],
    ["Paid orders", stats.paidOrders], ["Gross value", money(stats.grossValue)], ["Payments to review", stats.paymentsNeedingReview ?? stats.paymentsToReview],
  ];
  const monthly = Array.isArray(stats.monthly) ? stats.monthly.map((item) => ({ ...item, gross: Number(item.gross ?? item.total ?? 0) })) : [];
  const recentUsers = rowsOf(stats.recentUsers);
  const recentOrders = rowsOf(stats.recentOrders);
  return <Page title="Overview" subtitle="Platform activity at a glance."><DataState {...state} empty={!state.data}>{state.data && <>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">{metrics.map(([label, value], index) => <div key={label} className={`min-w-0 rounded-3xl p-5 transition-transform duration-500 ease-spring hover:-translate-y-1.5 sm:p-6 ${tints[index % tints.length]}`}><p className="font-medium">{label}</p><p className="mt-3 truncate font-display text-[17px] font-extrabold tracking-tight sm:text-2xl">{value ?? "—"}</p></div>)}</div>
    <section className={panelClass}><div className="mb-4"><h2 className="font-semibold text-gray-900">Monthly gross</h2><p className="text-xs text-gray-500">Gross order value by month</p></div><div className="h-64 w-full">{monthly.length ? <ResponsiveContainer width="100%" height="100%"><BarChart data={monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><YAxis tickFormatter={(value) => `${Math.round(value / 1000)}k`} tickLine={false} axisLine={false} width={48} /><Tooltip formatter={(value) => money(value)} /><Bar dataKey="gross" fill="#5b1f6d" radius={[12, 12, 4, 4]} /></BarChart></ResponsiveContainer> : <div className="flex h-full items-center justify-center text-sm text-gray-500">No monthly data available.</div>}</div></section>
    <div className="grid gap-5 xl:grid-cols-2"><section className={panelClass}><h2 className="mb-3 font-semibold">Recent users</h2><Table headers={["Name", "Email", "Role", "Joined"]}>{recentUsers.length ? recentUsers.map((user) => <tr key={user._id || user.id || user.uid}><td className="px-4 py-3 font-medium">{user.name || "—"}</td><td className="px-4 py-3">{user.email || "—"}</td><td className="px-4 py-3 capitalize">{user.role || "—"}</td><td className="px-4 py-3">{formatDate(user.createdAt || user.joinedAt)}</td></tr>) : <EmptyRows columns={4} />}</Table></section><section className={panelClass}><h2 className="mb-3 font-semibold">Recent orders</h2><Table headers={["Order", "Buyer", "Total", "Status"]}>{recentOrders.length ? recentOrders.map((order) => <tr key={order._id || order.id}><td className="px-4 py-3 font-medium">{order.product || order.offerId || order._id || order.id || "Order"}</td><td className="px-4 py-3">{order.buyerName || order.buyer?.name || order.buyerEmail || "—"}</td><td className="px-4 py-3">{money(order.total ?? order.totalValue ?? order.amount)}</td><td className="px-4 py-3"><Status value={order.status} /></td></tr>) : <EmptyRows columns={4} />}</Table></section></div>
  </>}</DataState></Page>;
}

export function AdminUsers() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [active, setActive] = useState("");
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const { user: currentUser } = useAuth();
  const state = useData(() => api.admin.users({ q: query, role, active: active === "" ? undefined : active, page, limit: 20 }), [query, role, active, page]);
  const result = state.data?.meta ? state.data : state.data?.data?.meta ? state.data.data : payload(state.data) || {};
  const users = Array.isArray(result.data) ? result.data : rowsOf(result);
  const meta = result.meta || { page, pages: 1, total: users.length };

  const confirmActive = async () => {
    setBusy(true);
    try {
      await api.admin.setActive(target.id, target.active);
      toast.success(target.active ? "User activated." : "User deactivated.");
      setTarget(null);
      await state.reload();
    } catch (error) {
      toast.error(error.message || "Could not update the user.");
    } finally {
      setBusy(false);
    }
  };

  return <Page title="Users" subtitle={`${meta.total ?? 0} platform accounts`}><div className="flex flex-col gap-3 sm:flex-row"><label className="relative min-w-0 flex-1"><Icon icon="lucide:search" width={18} className="absolute left-3 top-3 text-gray-400" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search name, email or phone" className={`${inputClass} w-full pl-10`} /></label><select value={role} onChange={(event) => { setRole(event.target.value); setPage(1); }} className={inputClass}><option value="">All roles</option><option value="farmer">Farmer</option><option value="buyer">Buyer</option><option value="admin">Admin</option></select><select value={active} onChange={(event) => { setActive(event.target.value); setPage(1); }} className={inputClass}><option value="">All statuses</option><option value="true">Active</option><option value="false">Inactive</option></select></div>
    <DataState {...state} empty={!state.loading && !state.error && users.length === 0}><TableFrame headers={["User", "Phone", "Role", "Status", "Joined", "Action"]} empty={users.length === 0} page={Number(meta.page || page)} pages={Number(meta.pages || 1)} onPageChange={setPage}>{users.map((record) => {
      const id = record._id || record.id || record.uid;
      const isActive = record.active ?? record.isActive ?? record.status !== "inactive";
      const self = id === (currentUser?._id || currentUser?.id || currentUser?.uid) || record.email?.toLowerCase() === currentUser?.email?.toLowerCase();
      return <tr key={id}><td className="px-4 py-3"><p className="font-semibold text-gray-800">{record.name || "—"}</p><p className="text-xs text-gray-500">{record.email || "—"}</p></td><td className="px-4 py-3">{record.phone || "—"}</td><td className="px-4 py-3 capitalize">{record.role || "—"}</td><td className="px-4 py-3"><Status value={isActive ? "active" : "inactive"} /></td><td className="px-4 py-3">{formatDate(record.createdAt || record.joinedAt)}</td><td className="px-4 py-3"><button type="button" disabled={self} title={self ? "You cannot deactivate your own admin account." : undefined} onClick={() => setTarget({ id, active: !isActive, name: record.name || record.email })} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40">{isActive ? "Deactivate" : "Activate"}</button></td></tr>;
    })}</TableFrame></DataState>
    {target && <ConfirmDialog title={`${target.active ? "Activate" : "Deactivate"} user?`} message={`${target.active ? "Restore access for" : "Prevent sign-in for"} ${target.name}?`} confirmLabel={target.active ? "Activate user" : "Deactivate user"} busy={busy} onCancel={() => setTarget(null)} onConfirm={confirmActive} />}
  </Page>;
}

export function AdminListings() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const state = useData(() => api.admin.listings({ q: query, status, page }), [query, status, page]);
  const listings = rowsOf(state.data);

  const confirmDelete = async () => {
    setBusy(true);
    try {
      await api.admin.deleteListing(target.id);
      toast.success("Listing deleted. Open offers were cancelled by the server.");
      setTarget(null);
      await state.reload();
    } catch (error) {
      toast.error(error.message || "Could not delete listing.");
    } finally {
      setBusy(false);
    }
  };

  return <Page title="Listings" subtitle="Review live marketplace listings."><div className="flex flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Icon icon="lucide:search" width={18} className="absolute left-3 top-3 text-gray-400" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search listings" className={`${inputClass} w-full pl-10`} /></label><select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className={inputClass}><option value="">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
    <DataState {...state} empty={!state.loading && !state.error && listings.length === 0}><TableFrame headers={["Product", "Farmer", "Price", "Remaining", "Status", "Rating", ""]} empty={!listings.length} page={page} pages={Number(state.data?.meta?.pages || 1)} onPageChange={setPage}>{listings.map((item) => <tr key={item._id || item.id}><td className="px-4 py-3"><div className="flex items-center gap-3">{(item.image || item.imageUrl) ? <img src={item.image || item.imageUrl} alt="" className="h-11 w-11 rounded-lg object-cover" /> : <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-brand"><Icon icon="lucide:leaf" /></span>}<span className="font-semibold">{item.product || item.prod || "—"}</span></div></td><td className="px-4 py-3">{item.farmerName || item.farmer?.name || item.farmerEmail || "—"}</td><td className="px-4 py-3">{money(item.price)}</td><td className="px-4 py-3">{item.remainingQuantity ?? item.quantity ?? "—"} {item.unit || ""}</td><td className="px-4 py-3"><Status value={item.status || (item.active ? "active" : "inactive")} /></td><td className="px-4 py-3">{item.rating ?? "—"}</td><td className="px-4 py-3"><button type="button" onClick={() => setTarget({ id: item._id || item.id, product: item.product || item.prod })} aria-label={`Delete ${item.product || "listing"}`} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Icon icon="lucide:trash-2" width={17} /></button></td></tr>)}</TableFrame></DataState>
    {target && <ConfirmDialog title="Delete listing?" message={`Delete ${target.product || "this listing"}? Any open offers for this listing will be cancelled.`} confirmLabel="Delete listing" busy={busy} onCancel={() => setTarget(null)} onConfirm={confirmDelete} />}
  </Page>;
}

export function AdminOrders() {
  const [tab, setTab] = useState("offers");
  const [status, setStatus] = useState("");
  const offersState = useData(() => api.admin.offers({ status, limit: 100 }), [status]);
  const ordersState = useData(() => api.admin.orders(), []);
  const state = tab === "offers" ? offersState : ordersState;
  const records = rowsOf(state.data);
  return <Page title="Offers & Orders" subtitle="Read-only marketplace transactions."><div className="flex flex-wrap items-center justify-between gap-3"><div className="inline-flex rounded-xl border border-gray-200 bg-white p-1"><button type="button" onClick={() => setTab("offers")} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === "offers" ? "bg-brand text-white" : "text-gray-600"}`}>Offers</button><button type="button" onClick={() => setTab("orders")} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === "orders" ? "bg-brand text-white" : "text-gray-600"}`}>Orders</button></div>{tab === "offers" && <select value={status} onChange={(event) => setStatus(event.target.value)} className={inputClass}><option value="">All statuses</option>{["Pending", "Accepted", "Rejected", "Paid", "Completed", "Cancelled"].map((item) => <option key={item} value={item}>{item}</option>)}</select>}</div>
    <DataState {...state} empty={!state.loading && !state.error && records.length === 0}><TableFrame headers={["Product", "Buyer", "Farmer", "Quantity", "Total", "Status", "Delivery", "Date", "Payment reference"]} empty={!records.length}>{records.map((item) => <tr key={item._id || item.id}><td className="px-4 py-3 font-semibold">{item.product || item.prod || "—"}</td><td className="px-4 py-3">{item.buyerName || item.buyer?.name || item.buyerEmail || "—"}</td><td className="px-4 py-3">{item.farmerName || item.farmer?.name || item.farmerEmail || "—"}</td><td className="px-4 py-3">{item.quantity ?? "—"}</td><td className="px-4 py-3">{money(item.total ?? item.totalValue ?? item.amount)}</td><td className="px-4 py-3"><Status value={item.status} /></td><td className="px-4 py-3"><Status value={item.deliveryStatus || item.delivery?.status || "—"} /></td><td className="px-4 py-3">{formatDate(item.createdAt || item.date || item.timestamp)}</td><td className="px-4 py-3">{item.paymentReference || item.reference || "—"}</td></tr>)}</TableFrame></DataState>
  </Page>;
}

const paymentExplanation = {
  mismatch: "The recorded payment amount or reference does not match the expected transaction.",
  needs_review: "This payment needs manual review before it can be confirmed.",
  failed: "The payment provider reported that the transaction failed.",
};

export function AdminPayments() {
  const state = useData(() => api.admin.payments(), []);
  const payments = rowsOf(state.data);
  return <Page title="Payments review" subtitle="Flagged and failed payment records."><DataState {...state} empty={!state.loading && !state.error && payments.length === 0}><TableFrame headers={["Reference", "Offer", "Amount", "Status", "Date", "Review note"]} empty={!payments.length}>{payments.map((payment) => <tr key={payment._id || payment.id || payment.reference}><td className="px-4 py-3 font-semibold">{payment.reference || payment.paymentReference || "—"}</td><td className="px-4 py-3">{payment.offerId || payment.offer?._id || "—"}</td><td className="px-4 py-3">{money(payment.amount)}</td><td className="px-4 py-3"><Status value={payment.status} /></td><td className="px-4 py-3">{formatDate(payment.createdAt || payment.date)}</td><td className="max-w-sm px-4 py-3 text-gray-600">{payment.explanation || payment.reason || paymentExplanation[payment.status] || "Flagged for administrator review."}</td></tr>)}</TableFrame></DataState></Page>;
}

export function AdminPrices() {
  const state = useData(() => api.admin.prices(), []);
  const result = payload(state.data) || {};
  const initialItems = result.reference?.items || result.items || [];
  const platformStats = result.platformStats || {};
  const [items, setItems] = useState([]);
  const [source, setSource] = useState("FWAN");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    setItems(initialItems.map((item) => ({ ...item })));
    setSource(result.reference?.source || "FWAN");
  }, [state.data]);

  const updateItem = (index, key, value) => setItems((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item));
  const saveItems = async () => {
    const invalid = items.find((item) => !item.product?.trim() || !item.unit?.trim() || item.min === "" || item.max === "" || !Number.isFinite(Number(item.min)) || !Number.isFinite(Number(item.max)) || Number(item.min) > Number(item.max));
    if (invalid) return toast.error("Enter a product and unit, valid numeric prices, and make sure minimum is not above maximum.");
    setSaving(true);
    try {
      await api.admin.updatePrices(items.map((item) => ({ ...item, min: Number(item.min), max: Number(item.max) })), source);
      toast.success("Market prices saved.");
      await state.reload();
    } catch (error) {
      toast.error(error.message || "Could not save market prices.");
    } finally {
      setSaving(false);
    }
  };

  const averages = Object.entries(platformStats);
  return <Page title="Market prices" subtitle="Maintain reference price ranges for the marketplace." action={<button type="button" onClick={saveItems} disabled={saving || state.loading} className={buttonClass}><Icon icon={saving ? "lucide:loader-circle" : "lucide:save"} className={saving ? "animate-spin" : ""} width={17} />{saving ? "Saving..." : "Save changes"}</button>}>
    <DataState {...state} empty={false}>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(260px,0.8fr)]"><section className={panelClass}><div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Reference prices</h2><button type="button" onClick={() => setItems((current) => [...current, { product: "", unit: "kg", min: "", max: "" }])} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold hover:bg-gray-50"><Icon icon="lucide:plus" width={17} />Add row</button></div><div className="overflow-x-auto"><table className="w-full min-w-[540px] text-left text-sm"><thead><tr className="border-b border-gray-100 text-xs text-gray-500"><th className="px-2 py-3">Product</th><th className="px-2 py-3">Unit</th><th className="px-2 py-3">Min (₦)</th><th className="px-2 py-3">Max (₦)</th><th className="px-2 py-3"></th></tr></thead><tbody className="divide-y divide-gray-100">{items.map((item, index) => <tr key={`${item.product}-${index}`}><td className="px-2 py-2"><input value={item.product || ""} onChange={(event) => updateItem(index, "product", event.target.value)} className={`${inputClass} w-full`} /></td><td className="px-2 py-2"><input value={item.unit || ""} onChange={(event) => updateItem(index, "unit", event.target.value)} className={`${inputClass} w-20`} /></td><td className="px-2 py-2"><input type="number" min="0" value={item.min ?? ""} onChange={(event) => updateItem(index, "min", event.target.value)} className={`${inputClass} w-28`} /></td><td className="px-2 py-2"><input type="number" min="0" value={item.max ?? ""} onChange={(event) => updateItem(index, "max", event.target.value)} className={`${inputClass} w-28`} /></td><td className="px-2 py-2"><button type="button" onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label="Remove unsaved row" className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"><Icon icon="lucide:minus" width={17} /></button></td></tr>)}</tbody></table></div><label className="mt-5 block max-w-xs text-xs font-semibold text-gray-600">Source<input value={source} onChange={(event) => setSource(event.target.value)} className={`${inputClass} mt-1.5 block w-full`} /></label></section>
      <section className={`${panelClass} h-fit`}><div className="mb-4 flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-brand"><Icon icon="lucide:chart-no-axes-combined" width={19} /></span><div><h2 className="font-semibold">Real averages from FWAN</h2><p className="text-xs text-gray-500">Read-only platform statistics</p></div></div>{averages.length ? <dl className="divide-y divide-gray-100">{averages.map(([key, value]) => <div key={key} className="flex items-center justify-between gap-3 py-3 text-sm"><dt className="capitalize text-gray-500">{key.replaceAll(/([A-Z])/g, " $1").replaceAll("_", " ")}</dt><dd className="text-right font-semibold text-gray-800">{typeof value === "number" ? value.toLocaleString() : String(value)}</dd></div>)}</dl> : <p className="text-sm text-gray-500">No platform averages available.</p>}</section></div>
    </DataState>
  </Page>;
}

export function AdminProfile() {
  const { user, signOutAdmin } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const changePassword = async (event) => {
    event.preventDefault();
    if (newPassword.length < 8 || !/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) return toast.error("New password must be at least 8 characters and include letters and numbers.");
    setBusy(true);
    try {
      await api.admin.changePassword(currentPassword, newPassword);
      toast.success("Password changed.");
      setCurrentPassword("");
      setNewPassword("");
    } catch (error) {
      toast.error(error.message || "Could not change password.");
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await signOutAdmin();
    navigate("/adminsignin", { replace: true });
  };

  return <Page title="Settings & profile" subtitle="Manage your administrator account."><div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"><section className={panelClass}><h2 className="font-semibold">Account profile</h2><div className="mt-5 flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-brand"><Icon icon="lucide:shield-check" width={27} /></span><div><p className="font-semibold text-gray-900">{user?.name || user?.displayName || "Administrator"}</p><p className="mt-1 text-sm text-gray-500">{user?.email || "—"}</p></div></div><button type="button" onClick={logout} className="mt-7 inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"><Icon icon="lucide:log-out" width={17} />Sign out</button></section><section className={panelClass}><h2 className="font-semibold">Change password</h2><p className="mt-1 text-sm text-gray-500">Use at least 8 characters with letters and numbers.</p><form onSubmit={changePassword} className="mt-5 space-y-4"><label className="block text-sm font-medium text-gray-700">Current password<input required type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className={`${inputClass} mt-1.5 block w-full`} /></label><label className="block text-sm font-medium text-gray-700">New password<input required type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className={`${inputClass} mt-1.5 block w-full`} /></label><button type="submit" disabled={busy} className={buttonClass}>{busy && <Icon icon="lucide:loader-circle" className="animate-spin" width={17} />}{busy ? "Updating..." : "Update password"}</button></form></section></div></Page>;
}
