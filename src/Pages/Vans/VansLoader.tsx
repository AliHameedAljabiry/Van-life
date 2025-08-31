import { getVans } from "../../Database";
import { defer } from "react-router-dom";

// Typed loader function
export async function vansLoader() {
  return defer({ 
    vans: getVans() 
  });
}