import { useRouteError } from "react-router-dom";

const Error: React.FC = () => {
    const error = useRouteError()
    console.log(error)
    return(
        <div>Error: Failed to load data.</div>
    )
}

export default Error