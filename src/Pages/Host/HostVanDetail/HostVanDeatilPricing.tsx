import React from "react";
import { useOutletContext } from "react-router-dom";

// Define the type for the van
interface HostVan {
    id: string;
    name: string;
    price: number;
    type: string;
    description: string;
    imageUrl: string;
}

// Define the type for the context
interface HostVanContext {
    currentHostVan: HostVan;
}

const HostVanDetailsPricing: React.FC = () => {
    // Use the context with the defined type
    const { currentHostVan } = useOutletContext<HostVanContext>();

    return (
        <div className="">
            <div className="container">
                <div className="pt-5 ps-1 pe-4 pb-5">
                    <h3 className="pt-1">
                        ${currentHostVan.price}
                        <span className="fw-normal">/day</span>
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default HostVanDetailsPricing;