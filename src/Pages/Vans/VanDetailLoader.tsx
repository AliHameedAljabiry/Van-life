import { getVans } from "../../Database";
import { defer } from "react-router-dom";


export async function vanDetailLoader() {
    return defer(
        { vanDetail: getVans() }
    );
}

