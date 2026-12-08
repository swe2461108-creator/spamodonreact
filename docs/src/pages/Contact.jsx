import { useRef, useState } from "react";
import { local } from "../lib/storage";
import usePageTitle from "../lib/usePageTitle";

export default function Contact() {
    usePageTitle("Холбоо барих | Урлахуйн Өргөө");
    const formRef = useRef(null);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState(null);   // { ok, text }

    const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

    function submit(e) {
        e.preventDefault();
        if (!formRef.current.reportValidity()) return;

        const messages = local.get("contactMessages", []);
        const saved = local.set("contactMessages", [...messages, {
            name: form.name.trim(), email: form.email.trim(), message: form.message.trim(),
            createdAt: new Date().toISOString()
        }]);

        setStatus(saved
            ? { ok: true, text: "Таны зурвас амжилттай бүртгэгдлээ." }
            : { ok: false, text: "Зурвас хадгалахад алдаа гарлаа. Дахин оролдоно уу." });
        if (saved) setForm({ name: "", email: "", message: "" });
    }

    return (
        <main id="main" className="contact-page">
            <section className="page-hero">
                <div className="container">
                    <span>БИДЭНТЭЙ ХОЛБОГДОХ</span>
                    <h1>Холбоо барих</h1>
                    <p>Танд асуулт байна уу? Бидэнтэй холбогдоорой.</p>
                </div>
            </section>

            <section className="container contact-content">
                <div className="contact-information">
                    <h2>Бидэнтэй холбогдох</h2>
                    <p>Таны санал хүсэлт, асуултад бид баяртайгаар хариулах болно.</p>

                    <div className="contact-info-item">
                        <i className="fa-solid fa-phone" aria-hidden="true" />
                        <div><h3>Утас</h3><p><a href="tel:95538107">95538107</a></p></div>
                    </div>
                    <div className="contact-info-item">
                        <i className="fa-solid fa-envelope" aria-hidden="true" />
                        <div><h3>И-мэйл</h3><p><a href="mailto:ishbazarjanluu@gmail.com">ishbazarjanluu@gmail.com</a></p></div>
                    </div>
                    <div className="contact-info-item">
                        <i className="fa-solid fa-location-dot" aria-hidden="true" />
                        <div><h3>Хаяг</h3><p>Говь-Алтай аймгийн Эрдэнэ сум</p></div>
                    </div>
                </div>

                <form className="contact-form" ref={formRef} onSubmit={submit} noValidate>
                    <h2>Бидэнд зурвас илгээх</h2>

                    <label htmlFor="contactName">Таны нэр</label>
                    <input id="contactName" type="text" autoComplete="name" placeholder="Нэрээ оруулна уу"
                           required value={form.name} onChange={set("name")} />

                    <label htmlFor="contactEmail">И-мэйл</label>
                    <input id="contactEmail" type="email" autoComplete="email" placeholder="И-мэйл хаяг"
                           required value={form.email} onChange={set("email")} />

                    <label htmlFor="contactMessage">Зурвас</label>
                    <textarea id="contactMessage" rows={5} placeholder="Зурвасаа бичнэ үү..."
                              required value={form.message} onChange={set("message")} />

                    <button type="submit">Зурвас илгээх <i className="fa-solid fa-paper-plane" aria-hidden="true" /></button>

                    <p className={"form-status" + (status?.ok ? " is-success" : "")} role="status">{status?.text}</p>
                </form>
            </section>
        </main>
    );
}
