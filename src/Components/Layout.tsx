import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
const Layout: React.FC = () => {
    return (
        <div className="main-layout">
            <Header/>
            <Outlet/>
            <Footer/>
        </div>
    )
}

export default Layout