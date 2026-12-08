import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

// Хуудас солигдоход дээш гүйлгэнэ (hash холбоос байвал хөндөхгүй)
function ScrollToTop() {
    const { pathname, hash } = useLocation();
    useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
    return null;
}

export default function Layout() {
    return (
        <>
            <ScrollToTop />
            <a className="skip-link" href="#main">Үндсэн агуулга руу очих</a>
            <Header />
            <Outlet />
            <Footer />
        </>
    );
}
