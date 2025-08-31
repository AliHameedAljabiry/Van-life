import { defer } from "react-router-dom";
import { getVans } from "../../Database"
;


// Loader function to fetch data from local JSON file
export async function hostDashboardLoader() {
    return defer({ vans: getVans() });
}