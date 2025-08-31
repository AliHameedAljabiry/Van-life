import { useOutletContext } from "react-router-dom"

// Define the type for the van
interface HostVan {
    id: string;
    name: string;
    price: number;
    type: string;
    description: string;
    imageUrl: string;
    visibility: string;
}
// Define the type for the context
interface HostVanContext {
    currentHostVan: HostVan;
}

const HostVanDetailsPhotos: React.FC = () => {

    const {currentHostVan} = useOutletContext() as HostVanContext

    return (
        <div className="">
            <div className="container ">
                <div className="pt-5 ps-1 pe-4 pb-5"> 
                    <img src={currentHostVan.imageUrl}  alt="van" className="img-fluid rounded-3 w-25 h-25"/> 
                </div>
                
        </div>
        
    </div>
    )
}

export default HostVanDetailsPhotos