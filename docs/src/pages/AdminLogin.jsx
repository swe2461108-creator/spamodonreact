import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { verifyPassword } from "../lib/passwords";
import usePageTitle from "../lib/usePageTitle";

/* ДЕМО: нэвтрэх нэр admin, нууц үг admin123. Нууц үг plaintext биш hash хэлбэрээр байна.
   Гэхдээ энэ бүхэн хөтөч дотор ажилладаг тул жинхэнэ хамгаалалт БИШ —
   бодит дэлгүүрт админ эрхийг зөвхөн сервер дээр шалгах ёстой. */
const ADMIN = {
    username: "admin",
    salt: "ZUnakMcirBGrkHw1W8k1GQ==",
    hash: "61GmT/XTnNOadDugEoRmzwSD7b5BMgo1WmZbqPK+eKc="
};

export default function AdminLogin() {
    usePageTitle("Админ нэвтрэх | Урлахуйн Өргөө");
    const { isAdmin, adminLogin } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    if (isAdmin) return <Navigate to="/admin" replace />;

    async function submit(e) {
        e.preventDefault();
        setError("");
        setBusy(true);

        try {
            // Нэр буруу байсан ч hash тооцож, хариуны хугацааг ижил байлгана
            const passOk = await verifyPassword(password, ADMIN.salt, ADMIN.hash);
            if (username.trim() === ADMIN.username && passOk) {
                adminLogin();
                navigate("/admin");
                return;
            }
            setError("Нэвтрэх нэр эсвэл нууц үг буруу байна.");
        } catch (err) {
            setError(err.message);
        }
        setBusy(false);
    }

    return (
        <div className="admin-login-body">
            <main className="admin-login-container">
                <div className="admin-login-card">
                    <Link to="/" className="admin-login-logo"><i className="fa-solid fa-tree" aria-hidden="true" /> Урлахуйн Өргөө</Link>
                    <div className="admin-login-icon"><i className="fa-solid fa-user-shield" aria-hidden="true" /></div>
                    <h1>Админ нэвтрэх</h1>
                    <p className="admin-login-description">Удирдлагын самбарт нэвтрэх мэдээллээ оруулна уу.</p>

                    <form onSubmit={submit}>
                        <label htmlFor="adminUsername">Нэвтрэх нэр</label>
                        <div className="admin-input-group">
                            <i className="fa-solid fa-user" aria-hidden="true" />
                            <input id="adminUsername" type="text" placeholder="Нэвтрэх нэр" autoComplete="username"
                                   required value={username} onChange={e => setUsername(e.target.value)} />
                        </div>

                        <label htmlFor="adminPassword">Нууц үг</label>
                        <div className="admin-input-group">
                            <i className="fa-solid fa-lock" aria-hidden="true" />
                            <input id="adminPassword" type={show ? "text" : "password"} placeholder="Нууц үг"
                                   autoComplete="current-password" required value={password}
                                   onChange={e => setPassword(e.target.value)} />
                            <button type="button" onClick={() => setShow(s => !s)}
                                    aria-label={show ? "Нууц үгийг нуух" : "Нууц үгийг харуулах"}>
                                <i className={"fa-regular " + (show ? "fa-eye-slash" : "fa-eye")} aria-hidden="true" />
                            </button>
                        </div>

                        {error && <p className="login-error" role="alert">{error}</p>}

                        <button type="submit" className="admin-login-button" disabled={busy}>
                            Нэвтрэх <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                        </button>
                    </form>

                    <Link to="/" className="back-home"><i className="fa-solid fa-arrow-left" aria-hidden="true" /> Нүүр хуудас руу буцах</Link>
                </div>
            </main>
        </div>
    );
}
