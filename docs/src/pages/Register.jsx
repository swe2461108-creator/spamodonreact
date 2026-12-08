import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { hashPassword } from "../lib/passwords";
import { local } from "../lib/storage";
import usePageTitle from "../lib/usePageTitle";

export default function Register() {
    usePageTitle("Бүртгүүлэх | Урлахуйн Өргөө");
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
    const [message, setMessage] = useState({ text: "", ok: false });
    const [busy, setBusy] = useState(false);

    const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

    async function submit(e) {
        e.preventDefault();

        if (form.password !== form.confirm) {
            setMessage({ text: "Нууц үг хоорондоо таарахгүй байна.", ok: false });
            return;
        }

        const email = form.email.trim().toLowerCase();
        const users = local.get("users", []);

        if (users.some(u => u.email === email)) {
            setMessage({ text: "Энэ и-мэйл өмнө нь бүртгэгдсэн байна.", ok: false });
            return;
        }

        setBusy(true);
        try {
            const { salt, hash } = await hashPassword(form.password);
            const saved = local.set("users", [...users, {
                name: form.name.trim(), email, phone: form.phone.trim(), salt, hash,
                createdAt: new Date().toISOString()
            }]);
            if (!saved) throw new Error("Бүртгэл хадгалахад алдаа гарлаа.");

            setMessage({ text: "Бүртгэл амжилттай! Нэвтрэх хуудас руу шилжинэ.", ok: true });
            setTimeout(() => navigate("/login"), 900);
        } catch (err) {
            setMessage({ text: err.message, ok: false });
            setBusy(false);
        }
    }

    return (
        <div className="customer-auth">
            <main className="auth-container">
                <div className="auth-card">
                    <Link to="/" className="auth-logo"><i className="fa-solid fa-tree" aria-hidden="true" /> Урлахуйн Өргөө</Link>
                    <h1>Шинэ бүртгэл</h1>
                    <p>Урлахуйн Өргөөнд тавтай морилно уу.</p>

                    <form onSubmit={submit}>
                        <label htmlFor="registerName">Овог, нэр</label>
                        <input id="registerName" type="text" required autoComplete="name"
                               placeholder="Овог нэрээ оруулна уу" value={form.name} onChange={set("name")} />

                        <label htmlFor="registerEmail">И-мэйл</label>
                        <input id="registerEmail" type="email" required autoComplete="email"
                               placeholder="example@gmail.com" value={form.email} onChange={set("email")} />

                        <label htmlFor="registerPhone">Утасны дугаар</label>
                        <input id="registerPhone" type="tel" required autoComplete="tel-national" inputMode="numeric"
                               pattern="[0-9]{8}" maxLength={8} title="8 оронтой дугаар оруулна уу"
                               placeholder="8 оронтой дугаар" value={form.phone} onChange={set("phone")} />

                        <label htmlFor="registerPassword">Нууц үг</label>
                        <input id="registerPassword" type="password" minLength={6} required autoComplete="new-password"
                               placeholder="6-аас дээш тэмдэгт" value={form.password} onChange={set("password")} />

                        <label htmlFor="confirmPassword">Нууц үг давтах</label>
                        <input id="confirmPassword" type="password" minLength={6} required autoComplete="new-password"
                               placeholder="Нууц үгээ дахин оруулна уу" value={form.confirm} onChange={set("confirm")} />

                        <p className={"auth-message" + (message.ok ? " is-success" : "")} role="alert">{message.text}</p>

                        <button type="submit" className="auth-button" disabled={busy}>Бүртгүүлэх</button>
                    </form>

                    <p className="auth-switch">Бүртгэлтэй юу? <Link to="/login">Нэвтрэх</Link></p>
                </div>
            </main>
        </div>
    );
}
