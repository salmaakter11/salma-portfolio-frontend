import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout({ children }) {
    return (
        <>
            <Sidebar />
            {children}
            <Footer />
        </>
    );
}