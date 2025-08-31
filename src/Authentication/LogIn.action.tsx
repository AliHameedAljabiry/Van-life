import { redirect } from "react-router-dom";
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Database';

export async function action({ request }: { request: Request }) {
    const formData = await request.formData();
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    // get the path that the user were in before he want to login, so we rediract the user after he login to the same path
    const pathname = new URL(request.url).searchParams.get("redirectTo") || "/host"

    try {
        await signInWithEmailAndPassword(auth, email, password)
        return redirect(pathname);
    }catch (error) {
        // Handle different Firebase auth errors
        let errorMessage = "Login failed. Please try again.";
        
        if (error instanceof Error) {
            switch (error.message) {
                case 'Firebase: Error (auth/invalid-email)':
                    errorMessage = "Invalid email address.";
                    break;
                case 'Firebase: Error (auth/user-not-found)':
                    errorMessage = "No account found with this email.";
                    break;
                case 'Firebase: Error (auth/wrong-password)':
                    errorMessage = "Incorrect password.";
                    break;
                case 'Firebase: Error (auth/too-many-requests)':
                    errorMessage = "Too many attempts. Try again later.";
                    break;
                // Add more cases as needed
            }
        }
        
        // Return the error to be displayed in the login component
        return {
            error: errorMessage,
            email // Return email so user doesn't have to retype it
        };
    }
        
}