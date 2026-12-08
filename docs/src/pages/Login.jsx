import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { hashPassword, verifyPassword } from "../lib/passwords";
import { local } from "../lib/storage";
import usePageTitle from "../lib/usePageTitle";

export default function Login() {
    usePageTitle("Нэвтрэх | Урлахуйн Өргөө");
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState({ text: "", ok: false });
    const [busy, setBusy] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setBusy(true);

        try {
            const users = local.get("users", []);
            const user = users.find(u => u.email === email.trim().toLowerCase());
            let valid = false;

            if (user?.hash) {
                valid = await verifyPassword(password, user.salt, user.hash);
            } else if (user && typeof user.password === "string") {
                // Хуучин (plaintext) бүртгэл: таарвал hash болгож шинэчилнэ
                valid = user.password === password;
                if (valid) {
                    const { salt, hash } = await hashPassword(password);
                    Object.assign(user, { salt, hash });
                    delete user.password;
                    local.set("users", users);
                }
            }

            if (!valid) {
                setMessage({ text: "И-мэйл эсвэл нууц үг буруу байна.", ok: false });
                setBusy(false);
                return;
            }

            login(user);
            setMessage({ text: "Амжилттай нэвтэрлээ!", ok: true });
            setTimeout(() => navigate("/"), 500);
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
                    <h1>Тавтай морил!</h1>
                    <p>Өөрийн бүртгэлээр нэвтэрнэ үү.</p>

                    <form onSubmit={submit}>
                        <label htmlFor="loginEmail">И-мэйл хаяг</label>
                        <input id="loginEmail" type="email" autoComplete="email" placeholder="example@gmail.com"
                               required value={email} onChange={e => setEmail(e.target.value)} />

                        <label htmlFor="loginPassword">Нууц үг</label>
                        <input id="loginPassword" type="password" autoComplete="current-password"
                               placeholder="Нууц үгээ оруулна уу" required value={password}
                               onChange={e => setPassword(e.target.value)} />

                        <p className={"auth-message" + (message.ok ? " is-success" : "")} role="alert">{message.text}</p>

                        <button type="submit" className="auth-button" disabled={busy}>Нэвтрэх</button>
                    </form>

                    <p className="auth-switch">Бүртгэлгүй юу? <Link to="/register">Бүртгүүлэх</Link></p>
                    <Link to="/" className="auth-back"><i className="fa-solid fa-arrow-left" aria-hidden="true" /> Нүүр хуудас</Link>
                </div>
            </main>
        </div>
    );
}
