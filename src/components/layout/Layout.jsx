
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Footer";

export default function Layout({ cartCount }) {
    return (
        <>
            <Navbar cartCount={cartCount} />
            <Outlet />
            <Footer />
        </>
    );
}
