import { useEffect, useState } from "react";
import { restaurentMenu_Url } from "../utils/common";
import { useParams } from "react-router-dom";

const RestaurentMenu = () => {

    const { resId } = useParams();
    const [restaurantMenu, setRestaurantMenu] = useState([]);
    const [error, setError] = useState();

    useEffect(() => {
        fetchRestaurantMenu();
    }, [])

    const fetchRestaurantMenu = async () => {
        // await fetch(`/restaurant-menu/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=11.01020&lng=76.97010&restaurantId=${resId}`, {
        await fetch(`/restaurant-menu${resId}&catalog_qa=undefined&submitAction=ENTER`, {
            method: 'GET',
        })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
                return res.json();
            })
            .then((result) => {
                console.log({ result }, "res itemsss")
                // setRestaurantMenu(result?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurantMenu ?? [])
                setRestaurantMenu([5])
            })
            .catch((err) => setError(err.message));

    }

    console.log({ error })

    if (error) {
        return <div>Error</div>
    }

    return (restaurantMenu?.length === 0 ? <div>Loading</div> :
        <div className="res-container">
            {/* {restaurantMenu?.map((restaurant) => (
                <div className="res-card" key={restaurant?.info?.id}>
                    <img className="res-image" alt="food image" aria-label="food image" src={`${restaurentMenu_Url}${restaurant?.info?.cloudinaryImageId}`} />
                    <div className="res-name">Name: {restaurant?.info?.name}</div>
                    <div className="res-cuisines">Cuisines: {restaurant?.info?.cuisines.join(", ")}</div>
                    <div className="res-rating">Rating: {restaurant?.info?.avgRating}</div>
                    <div className="res-estimate">Estimate time: {restaurant?.info?.sla?.slaString}</div>
                </div>
            ))} */}
        </div>
    )
}

export default RestaurentMenu;