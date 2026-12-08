import { Link } from "react-router-dom";
import usePageTitle from "../lib/usePageTitle";

export default function NotFound() {
    usePageTitle("Хуудас олдсонгүй | Урлахуйн Өргөө");
    return (
        <main id="main" className="cart-page">
            <div className="container">
                <div className="status-panel">
                    <i className="fa-solid fa-box-open" aria-hidden="true" />
                    <h2>Хуудас олдсонгүй</h2>
                    <p>Таны хайсан хуудас байхгүй эсвэл зөөгдсөн байна.</p>
                    <Link to="/" className="btn btn-primary">Нүүр хуудас руу буцах</Link>
                </div>
            </div>
        </main>
    );
}
