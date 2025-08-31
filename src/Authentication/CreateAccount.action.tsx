import { redirect } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../Database';

export async function action({ request }: { request: Request }) {
    const formData = await request.formData();
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;
    const name = formData.get("name") as string;
    const photoURL = formData.get("photoURL") as string;

    if (password !== confirmPassword) {
        throw new Error("Passwords don't match");
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
            displayName: name,
            photoURL: photoURL || undefined
        });
        return redirect('/');
    } catch (error) {
        console.error(error);
        return error;
    }
}