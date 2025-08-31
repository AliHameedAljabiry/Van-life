import { defer } from "react-router-dom"
import { getVans } from "../../../Database"

export async function hostVanDetailLoader() {
    return defer({hostVanDetail: getVans()})
  }