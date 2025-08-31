import { useState, useEffect } from "react";
import { Form, useActionData } from "react-router-dom";
import useAuth from "../Authentication/UseAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

const UpdateProfile: React.FC = () => {
    const actionData = useActionData() as { error?: string, formData?: { name: string, photoURL: string } };
    const { user } = useAuth();
    const [isFormValid, setIsFormValid] = useState(false);
    const [touchedFields, setTouchedFields] = useState({
        name: false,
    });
    
    // Initialize formData with user data or action data
    const [formData, setFormData] = useState({
        name: actionData?.formData?.name || user?.displayName || '',
        photoURL: actionData?.formData?.photoURL || user?.photoURL || ''
    });

    const goBackToPreviousPage = () => {
        window.history.back();
    }

    useEffect(() => {
        setIsFormValid(
            formData.name.length > 0   
        );
    }, [formData]);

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
            setTouchedFields({
                name: true,
            });
        }
    };

    const shouldShowError = (fieldName: keyof typeof touchedFields) => {
        return touchedFields[fieldName] && (
            (fieldName === 'name' && !formData.name)   
        );
    };

    return (
        <div className="page">
            <div className="container pt-5">
                <div className="">
                    <button
                        type="button"
                        onClick={goBackToPreviousPage}
                        className="goBack-link text-decoration-none text-black d-flex align-items-center gap-2 ms-1 pt-4 pb-4">
                        <FontAwesomeIcon icon={faArrowLeft} className=" fs-5  back-icon text-black-50"/>
                        <h4 className=" pt-2 fs-5 ">Back to previous page</h4>
                    </button>
                </div>
                <div className="update-profile">
                    <h2 className="fw-bold text-center  pb-3">
                        Hello {user?.displayName}
                    </h2>
                    <p className="fs-5">You're currently signed in with this email address:</p>
                    <p>"{user?.email}"</p>
                    <h3>Update your profile (Name and Photo)</h3>

                    <Form method="post" replace className="login-form m-auto" onSubmit={handleSubmit}>
                        {actionData?.error && (
                        <div className="alert alert-danger">
                            {actionData.error}
                        </div>
                        )}

                        {/* Name Field - Controlled Input */}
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

                        {/* Photo URL Field - Controlled Input */}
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

                        {/* Submit Button */}
                        <div className="d-flex justify-content-center">
                            <button 
                                type="submit"
                                className="btn btn-success btn-block btn-lg gradient-custom-4 text-body"
                                disabled={!isFormValid}
                            >
                                Update
                            </button>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    )
}

export default UpdateProfile;