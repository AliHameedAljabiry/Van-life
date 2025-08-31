import { redirect } from "react-router-dom";
import { updateProfile, getAuth } from 'firebase/auth';



export async function updateProfileaction({ request }: { request: Request }) {
    const formData = await request.formData();
    const name = formData.get("name") as string;
    const photoURL = formData.get("photoURL") as string;
    
    try {
        // Always get fresh auth state
        const { currentUser } = getAuth();
        
        if (!currentUser) {
            throw new Error("Please sign in to update your profile");
        }

        await updateProfile(currentUser, {
            displayName: name,
            photoURL: photoURL || undefined
        });
        
        // Optional: Force refresh of auth state
        await currentUser.reload();
        
        return redirect('/user?updated=true');
    } catch (error) {
        console.error("Profile update error:", error);
        return {
            error: error instanceof Error ? error.message : "Profile update failed",
            formData: { name, photoURL } // Return form data to repopulate form
        };
    }
}