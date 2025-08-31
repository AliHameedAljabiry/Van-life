import { NavLink } from "react-router-dom";

const HostNav: React.FC = () => {
    
    return (
        <header>
            <nav className="host-nav pt-5">
                <div className="container d-flex gap-4">
                    <NavLink
                        className={({ isActive }) => 
                            `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                            }
                        to="."
                        end
                    >Dashboard</NavLink>
                    <NavLink
                        className={({ isActive }) => 
                            `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                            }
                        to="income"
                    >Income</NavLink>
                    <NavLink
                        className={({ isActive }) => 
                            `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                            }
                        to="hostVans"
                    >Vans</NavLink>
                    <NavLink
                        className={({ isActive }) => 
                            `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                            }
                        to="reviews"
                    >Reviews</NavLink>
                </div>
            </nav> 
        </header>
    )
}

export default HostNav