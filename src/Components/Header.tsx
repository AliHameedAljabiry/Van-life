import { Link, NavLink, Form  } from "react-router-dom"
import useAuth from "../Authentication/UseAuth"
import { useState, useEffect } from "react";




const Header: React.FC = () => {
    const { user } = useAuth();
    const [userImg, setUserImg] = useState<string>();
    const [userFirstNameLetter, setUserFirstNameLetter] = useState<string>('');
    // const [showUserInfo, setShowUserInfo] = useState<boolean>(false);
    

    // handle user photo from database
    useEffect(() => {
        if (user !== null) {
            const photoURL = user.photoURL;
            if (photoURL) {
                setUserImg(photoURL)
            }  
        }
    }, [user])

    // handle defualt user photo that shows the user's first name letter
    useEffect(() => {
        if (user !== null) {
            const displayName = user.displayName;
            if (displayName) {
                const userFirstNameLetterVar = displayName.split(" ")[0][0]
                setUserFirstNameLetter(userFirstNameLetterVar)
            }
      }
    }, [user])
      
    
    


    return (
        <header>
           <nav className="navbar p-1 ps-5 pe-5 shadow-sm">
                <div className="container">

                    <Link
                        to='/'
                        className="home-link fs-2 fw-bolder mt-1 text-decoration-none"
                        >#VANLIFE</Link>

                    <div className="links d-flex align-items-center gap-4">
                        <NavLink
                            to="about"
                            className={({ isActive }) => 
                            `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                            }
                        >
                            About
                        </NavLink>

                        <NavLink
                            to='host'
                            className={({ isActive }) => 
                                `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                                }
                            >Host
                        </NavLink>

                        <NavLink
                            to='vans'
                            className={({ isActive }) => 
                                `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                                }
                            >Vans
                        </NavLink>

                        {!user &&
                            <NavLink
                            to='logIn'
                            className={({ isActive }) => 
                                `link text-decoration-none fw-bold fs-5 ${isActive ? "active" : ""}`
                                }
                            >Sign In
                            </NavLink>
                        }

                        {user && (
                            <Form method="post" action="signOut">
                            <button 
                                type="submit"
                                className="btn signOut p-0 link text-decoration-none fw-bold fs-5 "
                            >
                                Sign Out
                            </button>
                            </Form>
                        )}

                        {user && (
                            <Link 
                                to='user'
                                className={`user-img d-flex justify-content-center align-items-center rounded-circle text-decoration-none`}>
                                {userImg && <img alt="user-img" src={userImg} className="img-fluid rounded-circle"></img>}
                                { !userImg && <span className="text-light ">{userFirstNameLetter}</span> }
                            </Link>
                        )}
                        
                        
                    </div>
                </div>
           </nav> 
        </header>
    )
}

export default Header