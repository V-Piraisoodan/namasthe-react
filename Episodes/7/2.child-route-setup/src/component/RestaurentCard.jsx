import { useEffect, useState } from "react";
import { restaurent_Url } from "../utils/common";
import { Link } from "react-router-dom";

const RestaurentCard = () => {

    const [restaurants, setRestaurants] = useState([]);
    const [error, setError] = useState();

    useEffect(() => {
        fetchRestaurants();
    }, [])

    const fetchRestaurants = async () => {
        await fetch('/restaurants', {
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
                <Link key={restaurant?.info?.id} to={"restaurents/" + restaurant?.info?.id}>
                    <div className="res-card">
                        <img className="res-image" alt="food image" aria-label="food image" src={`${restaurent_Url}${restaurant?.info?.cloudinaryImageId}`} />
                        <div className="res-name">Name: {restaurant?.info?.name}</div>
                        <div className="res-cuisines">Cuisines: {restaurant?.info?.cuisines.join(", ")}</div>
                        <div className="res-rating">Rating: {restaurant?.info?.avgRating}</div>
                        <div className="res-estimate">Estimate time: {restaurant?.info?.sla?.slaString}</div>
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default RestaurentCard;