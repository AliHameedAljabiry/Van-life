import HostNav from "./HostNav";
import { Outlet } from "react-router-dom";
const HostLayout: React.FC = () => {
    return (
        <>
            <HostNav/>
            <Outlet/>
        </>
    )
}

export default HostLayout