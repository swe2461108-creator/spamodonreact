import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { formatPrice, normalize } from "../lib/format";
import { local } from "../lib/storage";
import usePageTitle from "../lib/usePageTitle";

const STATUSES = ["Хүлээгдэж буй", "Боловсруулж байна", "Хүргэлтэд гарсан", "Дууссан", "Цуцлагдсан"];
const STATUS_CLASS = {
    "Хүлээгдэж буй": "pending", "Боловсруулж байна": "progress",
    "Хүргэлтэд гарсан": "shipping", "Дууссан": "done", "Цуцлагдсан": "cancelled"
};

const readOrders = () => {
    const orders = local.get("orders", []);
    return Array.isArray(orders) ? orders : [];
};
const statusOf = order => order.status || STATUSES[0];

function OrderDialog({ order, onClose }) {
    const ref = useRef(null);

    useEffect(() => { if (order && !ref.current.open) ref.current.showModal(); }, [order]);

    const row = (label, value) => (<><dt>{label}</dt><dd>{value || "-"}</dd></>);

    return (
        <dialog ref={ref} className="order-dialog" aria-label="Захиалгын дэлгэрэнгүй"
                onClose={onClose} onClick={e => { if (e.target === ref.current) ref.current.close(); }}>
            <button type="button" className="dialog-close" aria-label="Хаах" onClick={() => ref.current.close()}>
                <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>

            {order && (
                <div className="dialog-body">
                    <h2>Захиалга {order.orderNumber}</h2>
                    <dl className="detail-list">
                        {row("Огноо", new Date(order.createdAt).toLocaleString("mn-MN"))}
                        {row("Нэр", order.customer?.name)}
                        {row("Утас", order.customer?.phone)}
                        {row("И-мэйл", order.customer?.email)}
                        {row("Хот / аймаг", order.delivery?.city)}
                        {row("Хаяг", order.delivery?.address)}
                        {row("Тайлбар", order.delivery?.note)}
                        {row("Төлбөрийн хэлбэр", order.payment)}
                        {row("Төлөв", statusOf(order))}
                    </dl>
                    <ul className="detail-products">
                        {(order.products || []).map((p, i) => (
                            <li key={i}><span>{p.name} × {Number(p.quantity)}</span><strong>{formatPrice(p.price * p.quantity)}</strong></li>
                        ))}
                    </ul>
                    <p className="detail-total"><span>Нийт төлбөр</span><strong>{formatPrice(order.total)}</strong></p>
                </div>
            )}
        </dialog>
    );
}

export default function Admin() {
    usePageTitle("Админ самбар | Урлахуйн Өргөө");
    const { adminLogout } = useAuth();
    const navigate = useNavigate();

    const [orders, setOrders] = useState(readOrders);
    const [statusFilter, setStatusFilter] = useState("");
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState(null);

    const stats = useMemo(() => {
        // Цуцлагдсан захиалгыг борлуулалтад оруулахгүй
        const sales = orders.filter(o => statusOf(o) !== "Цуцлагдсан").reduce((s, o) => s + Number(o.total || 0), 0);
        return {
            total: orders.length,
            sales,
            pending: orders.filter(o => statusOf(o) === STATUSES[0]).length,
            done: orders.filter(o => statusOf(o) === "Дууссан").length
        };
    }, [orders]);

    // Хамгийн шинэ нь эхэнд; индекс биш захиалгын дугаараар ажиллана
    const rows = useMemo(() => {
        const keyword = normalize(search);
        return [...orders]
            .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
            .filter(o => (!statusFilter || statusOf(o) === statusFilter) &&
                (!keyword || normalize([o.orderNumber, o.customer?.name, o.customer?.phone].join(" ")).includes(keyword)));
    }, [orders, statusFilter, search]);

    function changeStatus(orderNumber, status) {
        const next = orders.map(o => o.orderNumber === orderNumber ? { ...o, status } : o);
        local.set("orders", next);
        setOrders(next);
    }

    function logout() { adminLogout(); navigate("/admin-login", { replace: true }); }

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <Link to="/" className="admin-logo"><i className="fa-solid fa-tree" aria-hidden="true" /><span>Урлахуйн Өргөө</span></Link>
                <p className="admin-menu-title">УДИРДЛАГА</p>
                <a href="#dashboard" className="admin-link active"><i className="fa-solid fa-chart-line" aria-hidden="true" /> <span>Ерөнхий мэдээлэл</span></a>
                <a href="#orders" className="admin-link"><i className="fa-solid fa-box" aria-hidden="true" /> <span>Захиалгууд</span></a>
                <Link to="/" className="admin-link"><i className="fa-solid fa-store" aria-hidden="true" /> <span>Вэбсайт руу буцах</span></Link>
            </aside>

            <main className="admin-main">
                <header className="admin-header">
                    <div><h1>Админ самбар</h1><p>Дэлгүүрийн үйл ажиллагааны мэдээлэл</p></div>
                    <div className="admin-header-actions">
                        <span className="admin-user"><i className="fa-solid fa-circle-user" aria-hidden="true" /> Админ</span>
                        <button type="button" className="admin-logout" onClick={logout}>
                            <i className="fa-solid fa-right-from-bracket" aria-hidden="true" /> Гарах
                        </button>
                    </div>
                </header>

                <section id="dashboard" className="admin-stats" aria-label="Ерөнхий мэдээлэл">
                    <article className="stat-card"><i className="fa-solid fa-box-open" aria-hidden="true" /><p>Нийт захиалга</p><h2>{stats.total}</h2></article>
                    <article className="stat-card"><i className="fa-solid fa-coins" aria-hidden="true" /><p>Нийт борлуулалт</p><h2>{formatPrice(stats.sales)}</h2></article>
                    <article className="stat-card"><i className="fa-solid fa-clock" aria-hidden="true" /><p>Хүлээгдэж буй</p><h2>{stats.pending}</h2></article>
                    <article className="stat-card"><i className="fa-solid fa-circle-check" aria-hidden="true" /><p>Дууссан захиалга</p><h2>{stats.done}</h2></article>
                </section>

                <section id="orders" className="admin-orders">
                    <div className="admin-orders-heading">
                        <div>
                            <h2>Захиалгын жагсаалт</h2>
                            <p>Хэрэглэгчдийн захиалгыг удирдах. Цуцлагдсан захиалга борлуулалтад орохгүй.</p>
                        </div>
                        <button type="button" className="admin-refresh" onClick={() => setOrders(readOrders())}>
                            <i className="fa-solid fa-rotate" aria-hidden="true" /> Шинэчлэх
                        </button>
                    </div>

                    <div className="admin-filters">
                        <input type="search" placeholder="Дугаар, нэр, утсаар хайх" aria-label="Захиалга хайх"
                               value={search} onChange={e => setSearch(e.target.value)} />
                        <select aria-label="Төлвөөр шүүх" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                            <option value="">Бүх төлөв</option>
                            {STATUSES.map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>

                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th scope="col">Захиалгын дугаар</th><th scope="col">Хэрэглэгч</th><th scope="col">Утас</th>
                                    <th scope="col">Нийт үнэ</th><th scope="col">Төлөв</th><th scope="col">Үйлдэл</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map(order => (
                                    <tr key={order.orderNumber}>
                                        <td>{order.orderNumber || "-"}</td>
                                        <td>{order.customer?.name || "-"}</td>
                                        <td>{order.customer?.phone || "-"}</td>
                                        <td>{formatPrice(order.total)}</td>
                                        <td>
                                            <select className={`order-status status-${STATUS_CLASS[statusOf(order)] || "pending"}`}
                                                    aria-label={`Төлөв: ${order.orderNumber}`} value={statusOf(order)}
                                                    onChange={e => changeStatus(order.orderNumber, e.target.value)}>
                                                {STATUSES.map(s => <option key={s}>{s}</option>)}
                                            </select>
                                        </td>
                                        <td><button type="button" className="view-order" onClick={() => setSelected(order)}>Дэлгэрэнгүй</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {rows.length === 0 && (
                        <p className="no-orders">
                            {orders.length === 0 ? "Одоогоор захиалга бүртгэгдээгүй байна." : "Шүүлтэд тохирох захиалга олдсонгүй."}
                        </p>
                    )}
                </section>
            </main>

            <OrderDialog order={selected} onClose={() => setSelected(null)} />
        </div>
    );
}
