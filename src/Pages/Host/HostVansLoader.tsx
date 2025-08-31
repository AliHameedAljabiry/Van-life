import {defer} from "react-router-dom"
import {getVans} from "../../Database"


export async function hostVansLoader() {
    return defer({ hostVans: getVans() });
}