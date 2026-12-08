import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/format";
import { local } from "../lib/storage";
import usePageTitle from "../lib/usePageTitle";

function newOrderNumber(existing) {
    const d = new Date();
    const stamp = String(d.getFullYear()).slice(2) +
        String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    let number;
    do { number = `UR-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`; }
    while (existing.some(o => o.orderNumber === number));
    return number;
}

export default function Checkout() {
    usePageTitle("Захиалга баталгаажуулах | Урлахуйн Өргөө");
    const { lines, total, clear } = useCart();
    const { customer } = useAuth();
    const formRef = useRef(null);

    // Нэвтэрсэн бол мэдээллийг урьдчилан бөглөнө
    const user = customer && local.get("users", []).find(u => u.email === customer.email);
    const [form, setForm] = useState({
        name: customer?.name || "", phone: user?.phone || "", email: customer?.email || "",
        city: "", address: "", note: "", payment: ""
    });
    const [error, setError] = useState("");
    const [orderNumber, setOrderNumber] = useState(null);

    const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

    function submit(e) {
        e.preventDefault();
        setError("");
        if (!formRef.current.reportValidity()) return;

        const stored = local.get("orders", []);
        const orders = Array.isArray(stored) ? stored : [];

        // Үнийг каталогоос тооцно (хөтөч дотор засагдсан утгад найдахгүй)
        const order = {
            orderNumber: newOrderNumber(orders),
            customer: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() },
            delivery: { city: form.city, address: form.address.trim(), note: form.note.trim() },
            payment: form.payment,
            products: lines.map(({ product, quantity }) => ({
                id: product.id, name: product.name, price: product.price, quantity
            })),
            total,
            status: "Хүлээгдэж буй",
            createdAt: new Date().toISOString()
        };

        if (!local.set("orders", [...orders, order])) {
            setError("Захиалга хадгалахад алдаа гарлаа. Хөтчийн хадгалах зай дүүрсэн эсвэл хаалттай байж магадгүй.");
            return;
        }

        setOrderNumber(order.orderNumber);
        clear();
    }

    return (
        <main id="main" className="checkout-page">
            <div className="container">
                <div className="checkout-heading">
                    <span className="catalog-label">УРЛАХУЙН ӨРГӨӨ</span>
                    <h1>Захиалга баталгаажуулах</h1>
                    <p>Хүргэлтийн мэдээллээ үнэн зөв оруулна уу.</p>
                </div>

                {orderNumber ? (
                    <div className="status-panel is-success">
                        <i className="fa-solid fa-circle-check" aria-hidden="true" />
                        <h2 tabIndex={-1} ref={el => el && el.focus()}>Таны захиалга амжилттай бүртгэгдлээ</h2>
                        <p>Захиалгын дугаар: <strong>{orderNumber}</strong></p>
                        <p>Бид тантай удахгүй холбогдож баталгаажуулна.</p>
                        <Link to="/" className="btn btn-primary">Нүүр хуудас руу буцах</Link>
                    </div>
                ) : lines.length === 0 ? (
                    <div className="status-panel">
                        <i className="fa-solid fa-basket-shopping" aria-hidden="true" />
                        <h2>Таны сагс хоосон байна</h2>
                        <p>Захиалга өгөхийн өмнө бүтээгдэхүүнээ сагсандаа нэмнэ үү.</p>
                        <Link to="/products" className="btn btn-primary">Бүтээгдэхүүн үзэх</Link>
                    </div>
                ) : (
                    <div className="checkout-layout">
                        <form ref={formRef} className="checkout-form" onSubmit={submit} noValidate>
                            <section className="checkout-card">
                                <h2>Хэрэглэгчийн мэдээлэл</h2>

                                <label htmlFor="customerName">Овог, нэр</label>
                                <input id="customerName" type="text" required autoComplete="name"
                                       placeholder="Овог нэрээ оруулна уу" value={form.name} onChange={set("name")} />

                                <label htmlFor="customerPhone">Утасны дугаар</label>
                                <input id="customerPhone" type="tel" required autoComplete="tel-national"
                                       inputMode="numeric" pattern="[0-9]{8}" maxLength={8}
                                       title="8 оронтой дугаар оруулна уу" placeholder="8 оронтой дугаар"
                                       value={form.phone} onChange={set("phone")} />

                                <label htmlFor="customerEmail">И-мэйл хаяг <small>(заавал биш)</small></label>
                                <input id="customerEmail" type="email" autoComplete="email"
                                       placeholder="example@gmail.com" value={form.email} onChange={set("email")} />
                            </section>

                            <section className="checkout-card">
                                <h2>Хүргэлтийн мэдээлэл</h2>

                                <label htmlFor="customerCity">Хот / Аймаг</label>
                                <select id="customerCity" required value={form.city} onChange={set("city")}>
                                    <option value="">Сонгоно уу</option>
                                    <option>Улаанбаатар</option>
                                    <option>Дархан-Уул</option>
                                    <option>Орхон</option>
                                    <option>Бусад аймаг</option>
                                </select>

                                <label htmlFor="customerAddress">Дэлгэрэнгүй хаяг</label>
                                <textarea id="customerAddress" required rows={4} placeholder="Дүүрэг, хороо, байр, тоот..."
                                          value={form.address} onChange={set("address")} />

                                <label htmlFor="orderNote">Нэмэлт тайлбар <small>(заавал биш)</small></label>
                                <textarea id="orderNote" rows={3} placeholder="Хүргэлтийн талаар нэмэлт мэдээлэл..."
                                          value={form.note} onChange={set("note")} />
                            </section>

                            <fieldset className="checkout-card">
                                <legend>Төлбөрийн хэлбэр</legend>
                                {["Бэлэн мөнгөөр", "Дансаар"].map(option => (
                                    <label className="payment-option" key={option}>
                                        <input type="radio" name="payment" value={option} required
                                               checked={form.payment === option} onChange={set("payment")} />
                                        <span>{option === "Дансаар" ? "Дансаар шилжүүлэх" : "Хүргэлтээр бэлэн мөнгө төлөх"}</span>
                                    </label>
                                ))}
                            </fieldset>

                            <p className="form-status" role="alert">{error}</p>

                            <button type="submit" className="checkout-submit">
                                Захиалга баталгаажуулах <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                            </button>
                        </form>

                        <aside className="checkout-card order-summary" aria-labelledby="orderTitle">
                            <h2 id="orderTitle">Таны захиалга</h2>
                            {lines.map(({ product, quantity, lineTotal }) => (
                                <div className="checkout-product" key={product.id}>
                                    <div className="checkout-product-info">
                                        <span>{product.name}</span>
                                        <small>Тоо ширхэг: {quantity}</small>
                                    </div>
                                    <strong>{formatPrice(lineTotal)}</strong>
                                </div>
                            ))}
                            <div className="summary-divider" />
                            <div className="summary-total"><span>Нийт төлбөр</span><strong>{formatPrice(total)}</strong></div>
                        </aside>
                    </div>
                )}
            </div>
        </main>
    );
}
