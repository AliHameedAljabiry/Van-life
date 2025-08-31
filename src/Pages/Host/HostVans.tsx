import React from "react";
import { Link, useLoaderData, Await } from "react-router-dom";

interface Van {
    id: string;
    hostId: string;
    name: string;
    price: number;
    imageUrl: string;
    // Add other properties as needed
}

interface LoaderData {
    hostVans: Promise<Van[]>;
}

const HostVans: React.FC = () => {
    const newData = useLoaderData() as LoaderData;

    return (
        <div className="host host-vans">
            <div className="container pt-5">
                <h1 className="fw-bold pt-3 ps-3">Your listed vans</h1>

                <div className="mt-2 pb-5 row">
                    <React.Suspense fallback={<h2>Loading host vans...</h2>}>
                        <Await resolve={newData.hostVans}>
                            {(hostVans: Van[]) => (
                                hostVans.map(item => (
                                    <Link 
                                        to={`/host/hostVans/${item.id}`} // Use item.id instead of item.hostId
                                        key={item.id}
                                        className="host-vans-item text-decoration-none text-black d-flex gap-3 mt-4 ms-3 ms-sm-4 gap-5 p-4 rounded-3 col-11 col-lg-5"
                                    >
                                        <img 
                                            src={item.imageUrl} 
                                            alt={item.name} 
                                            className="img-fluid rounded-3" 
                                        />
                                        <div>
                                            <h4>{item.name}</h4>
                                            <p className="fs-5">${item.price}/day</p>
                                        </div>
                                    </Link>
                                ))
                            )}                          
                        </Await>
                    </React.Suspense>
                </div>
            </div>
        </div>
    );
};

export default HostVans;