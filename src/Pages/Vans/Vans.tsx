import React from "react";
// Correct import for v7.3.0


import { 
  Link, 
  useSearchParams, 
  useLoaderData, 
  Await, 
  
} from 'react-router-dom';


// Define your Van type
type Van = {
  id: string;
  name: string;
  price: number;
  type: 'simple' | 'luxury' | 'rugged';
  imageUrl: string;
  // Add other properties as needed
};



const Vans: React.FC = () => {
    const dataPromise = useLoaderData() as { vans: Promise<Van[]> };
    const [searchParams, setSearchParams] = useSearchParams();
    const typeFilter = searchParams.get("type");
    
    const handleFilterChange = (key: string, value: string | null) => {
        setSearchParams(prevParams => {
            const newParams = new URLSearchParams(prevParams);
            if (value === null) {
                newParams.delete(key);
            } else {
                newParams.set(key, value);
            }
            return newParams;
        });
    };

    return (
        <div className="vans page pb-5">
            <div className="container">
                <h1 className="fs-2 text-center  p-4">Explore our van options</h1>
                <React.Suspense fallback={<h2>Loading vans...</h2>}>
                    <Await resolve={dataPromise.vans}>
                        {(vans: Van[]) => {
                            const displayedVans = typeFilter 
                                ? vans.filter(van => van.type.toLowerCase() === typeFilter)
                                : vans;

                            return (
                                <>
                                    <div className="names d-flex justify-content-center algin-items-center gap-3 mb-5">
                                        <button
                                            type="button"
                                            onClick={() => handleFilterChange("type", "simple")}
                                            className={`btn ${typeFilter === "simple" ? "simple text-white" : "search"}`}
                                        >Simple</button>

                                        <button
                                            type="button"
                                            onClick={() => handleFilterChange("type", "luxury")}
                                            className={`btn ${typeFilter === "luxury" ? "luxury text-white" : "search"}`}
                                        >Luxury</button>

                                        <button
                                            type="button"
                                            onClick={() => handleFilterChange("type", "rugged")}
                                            className={`btn ${typeFilter === "rugged" ? "rugged text-white" : "search"}`}
                                        >Rugged</button>

                                        {typeFilter ? (
                                            <button
                                                type="button"
                                                onClick={() => handleFilterChange("type", null)}
                                                className="text-decoration-none text-black search"
                                            >Clear filters</button>
                                        ) : null}
                                    </div>

                                    <div className="container mb-5">
                                        <div className="row">
                                            {displayedVans.map((item) => (
                                                <Link
                                                    to={item.id}
                                                    state={{ 
                                                    search: `?${searchParams.toString()}`, 
                                                    typeFilter 
                                                    }}
                                                    className="text-decoration-none col-12 col-sm-6 col-md-4 col-lg-3 mt-5"
                                                    key={item.id}
                                                >
                                                    <img 
                                                    src={item.imageUrl} 
                                                    alt={item.name} 
                                                    className="img-fluid rounded-3"
                                                    loading="lazy"
                                                    />
                                                    <div className="van-info ps-1 pe-1 mt-2 d-flex justify-content-between">
                                                        <h4 className="fs-6 text-black">{item.name}</h4>
                                                        <div>
                                                            <span className="fs-6 text-black">${item.price}</span>
                                                            <span className="text-black">/day</span>
                                                        </div>
                                                    </div>
                                                    <button
                                                        type="button"
                                                    className={`btn text-white fs-6 mt-2 ${
                                                        item.type === "simple" ? "simple" :
                                                        item.type === "rugged" ? "rugged" : "luxury"
                                                    }`}
                                                    >
                                                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                                                    </button>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            );
                        }}
                    </Await>
                </React.Suspense>
            </div>
        </div>
    );
};

export default Vans;