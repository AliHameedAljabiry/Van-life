import { Form, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEyeSlash, faEye } from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect } from 'react';

const CreateAccount: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        photoURL: ''
    });
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [isFormValid, setIsFormValid] = useState(false);
    const [touchedFields, setTouchedFields] = useState({
        name: false,
        email: false,
        password: false,
        confirmPassword: false,
        terms: false
    });

    useEffect(() => {
        const passwordsMatch = formData.password === formData.confirmPassword;
        setIsFormValid(
            formData.name.length > 0 &&
            formData.email.length > 0 &&
            formData.password.length >= 6 &&
            passwordsMatch &&
            acceptedTerms
        );
    }, [formData, acceptedTerms]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name } = e.target;
        setTouchedFields(prev => ({
            ...prev,
            [name]: true
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        if (!isFormValid) {
            e.preventDefault();
            // Mark all fields as touched to show errors
            setTouchedFields({
                name: true,
                email: true,
                password: true,
                confirmPassword: true,
                terms: true
            });
        }
    };

    // Helper function to determine if error should be shown
    const shouldShowError = (fieldName: keyof typeof touchedFields) => {
        return touchedFields[fieldName] && (
            (fieldName === 'name' && !formData.name) ||
            (fieldName === 'email' && !formData.email) ||
            (fieldName === 'password' && formData.password.length < 6) ||
            (fieldName === 'confirmPassword' && formData.password !== formData.confirmPassword) ||
            (fieldName === 'terms' && !acceptedTerms)
        );
    };

    return (
        <div className="create-account login pt-3">
            <h1>Create Your Account</h1>
            <Form 
                method="post" 
                replace 
                className="login-form m-auto"
                onSubmit={handleSubmit}
            >
                {/* Name Field */}
                <div className="form-outline mb-4">
                    <input 
                        name="name"
                        type="text" 
                        placeholder="Your Name" 
                        className={`form-control form-control-lg ${shouldShowError('name') ? 'is-invalid' : ''}`}
                        required
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    {shouldShowError('name') && (
                        <div className="invalid-feedback">Name is required</div>
                    )}
                </div>

                {/* Email Field */}
                <div className="form-outline mb-4">
                    <input 
                        name="email"
                        type="email" 
                        placeholder="Your Email" 
                        className={`form-control form-control-lg ${shouldShowError('email') ? 'is-invalid' : ''}`}
                        required
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    {shouldShowError('email') && (
                        <div className="invalid-feedback">Email is required</div>
                    )}
                </div>

                {/* Password Field */}
                <div className="form-outline mb-4 position-relative">
                    <input 
                        name="password"
                        type={showPassword ? "text" : "password"} 
                        placeholder="Your Password (min 6 characters)" 
                        className={`form-control form-control-lg ${shouldShowError('password') ? 'is-invalid' : ''}`}
                        required
                        minLength={6}
                        value={formData.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    <span 
                        className={`icon position-absolute end-0 top-50  translate-middle-y pe-3 ${shouldShowError('password') ? 'pb-4 pe-4 me-3' : ''}` }
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                    </span>
                    {shouldShowError('password') && (
                        <div className="invalid-feedback">Password must be at least 6 characters</div>
                    )}
                </div>

                {/* Confirm Password Field */}
                <div className="form-outline mb-4 position-relative">
                    <input 
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"} 
                        placeholder="Confirm Your Password" 
                        className={`form-control form-control-lg ${shouldShowError('confirmPassword') ? 'is-invalid' : ''}`}
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    <span 
                        className={` icon position-absolute end-0 pb-5 translate-middle-y pe-3 ${shouldShowError('confirmPassword') ? 'pb-4 pe-4 me-3' : ''} `}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                        <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                    </span>
                    {shouldShowError('confirmPassword') && (
                        <div className="invalid-feedback">Passwords do not match</div>
                    )}
                </div>

                {/* Photo URL Field */}
                <div className="form-outline mb-4">
                    <input 
                        name="photoURL"
                        type="url" 
                        placeholder="Put a photoURL for your profile" 
                        className="form-control form-control-lg" 
                        value={formData.photoURL}
                        onChange={handleChange}
                    />
                </div>

                {/* Terms Checkbox */}
                <div className="form-check d-flex justify-content-center mb-5">
                    <input 
                        className={`form-check-input me-2 ${shouldShowError('terms') ? 'is-invalid' : ''}`}
                        type="checkbox" 
                        id="termsCheckbox"
                        checked={acceptedTerms}
                        onChange={(e) => {
                            setAcceptedTerms(e.target.checked);
                            setTouchedFields(prev => ({
                                ...prev,
                                terms: true
                            }));
                        }}
                        required
                    />
                    <label className="form-check-label" htmlFor="termsCheckbox">
                        I agree all statements in Terms of Service
                    </label>
                    {shouldShowError('terms') && (
                        <div className="invalid-feedback d-block text-center">You must accept the terms</div>
                    )}
                </div>

                {/* Submit Button */}
                <div className="d-flex justify-content-center">
                    <button 
                        type="submit"
                        className="btn btn-success btn-block btn-lg gradient-custom-4 text-body"
                        disabled={!isFormValid}
                    >
                        Register
                    </button>
                </div>

                {/* Login Link */}
                <p className="text-center text-muted mt-4 mb-4">
                    Have already an account? 
                    <Link to="/logIn" className="fw-bold text-body"><u>Login here</u></Link>
                </p>
            </Form>
        </div>
    )
}

export default CreateAccount;