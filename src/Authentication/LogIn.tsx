import { Form, useNavigation, Link, useActionData, useLoaderData,  useNavigate } from "react-router-dom"
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { useState } from "react"
import googleLogo from '../assets/google.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEyeSlash, faEye } from '@fortawesome/free-solid-svg-icons';
import { auth } from "../Database";



const LogIn: React.FC = () => {
    const loaderData = useLoaderData() as { message?: string };
    const navigaiton = useNavigation()
     const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const actionData = useActionData() as {error?: string; email?: string } | undefined;
    const provider = new GoogleAuthProvider();

    const signInWithGoogle = async () => {
        try {
            await signInWithPopup(auth, provider)
            navigate('/host')
        }catch(error) {
            return error
        }        
    }
    
    return (
        <div className="login ">
            <div className="container  pt-5  ">
                 {/* Display the message from the loader */}
                 {loaderData?.message && (
                    <h3 className="fw-bold text-danger text-center pt-5 pb-3">
                        {loaderData.message}
                    </h3>
                )}
                <button 
                    onClick={signInWithGoogle}
                    type="button"
                    className="sing-in-with-google  d-flex justify-content-center align-items-center btn btn-light shadow-sm fw-bold fs-4">
                        <img alt="img" src={googleLogo} className="img-fluid"></img>
                    Sign in with Google
                </button>
                
                <h1 className="fw-bold text-center  pb-3 pt-5">Sign in to your account</h1>
                <Form
                    method="post"
                    replace
                    className="login-form m-auto ">
                    {/* Error Message Display */}
                    {actionData?.error && (
                        <div className="alert alert-danger">
                            {actionData.error}
                        </div>
                    )}
                    {/* Email Field */}
                    <div className="form-group mb-3">
                        <input 
                            name="email"
                            type="email" 
                            placeholder="Email address" 
                            className="form-control"
                            required
                            defaultValue={actionData?.email || ''}
                        />
                    </div>

                    {/* Password Field */}
                    <div className="form-group position-relative mb-3">
                        <input 
                            name="password"
                            type={showPassword ? "text" : "password"} 
                            placeholder="Password" 
                            className="form-control"
                            required
                        />
                        <span 
                            className={` icon position-absolute end-0 top-50 translate-middle-y pe-3  `}
                            onClick={() => setShowPassword(!showPassword)}>
                            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                        </span>
                    </div>
                   
                    <button
                        aria-label="submitting"
                        type="submit"
                        disabled={navigaiton.state === "submitting"}
                        className="btn w-100 text-white fs-5 fw-bold mt-5 mb-5" >
                        { navigaiton.state === "submitting" ? "Logging in..." : "Log in"}
                    </button> 
                </Form>

                <div className="d-flex justify-content-center">
                    <Link
                        to='/createAcount'
                        className="text-decoration-none text-black text-cente pt-3 fs-5"
                        >Don’t have an account? <span className="create-acount">Create one now</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default LogIn