import { useEffect, useState } from "react";

const RestaurentCard = () => {

    const [restaurants, setRestaurants] = useState([]);
    const [error, setError] = useState();
    const imageSourse = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"

    useEffect(() => {
        fetchRestaurants();
    }, [])

    const fetchRestaurants = async () => {
        await fetch('/api', {
            method: 'GET',
        })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
                return res.json();
            })
            .then((result) => {
                // console.log(result?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants, "res itemsss")
                setRestaurants(result?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? [])
            })
            .catch((err) => setError(err.message));

    }

    if (error) {
        return <div>Error</div>
    }

    return (restaurants?.length === 0 ? <div>Loading</div> :
        <div className="res-container">
            {restaurants?.map((restaurant) => (
                <div className="res-card" key={restaurant?.info?.id}>
                    <img className="res-image" alt="food image" aria-label="food image" src={`${imageSourse}${restaurant?.info?.cloudinaryImageId}`} />
                    <div className="res-name">Name: {restaurant?.info?.name}</div>
                    <div className="res-cuisines">Cuisines: {restaurant?.info?.cuisines.join(", ")}</div>
                    <div className="res-rating">Rating: {restaurant?.info?.avgRating}</div>
                    <div className="res-estimate">Estimate time: {restaurant?.info?.sla?.slaString}</div>
                </div>
            ))}
        </div>
    )
}

export default RestaurentCard;