import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./component/Header";

const RestaurentCard = () => {
    return (
        <div className="res-card">
            <img className="res-image" alt="food image" aria-label="food image" src="https://images.pexels.com/photos/36701449/pexels-photo-36701449/free-photo-of-gourmet-vegetable-dish-with-edible-flowers.jpeg" />
            <h1 className="res-name">Dish Item</h1>
            <h4>Biriyani, North Indian</h4>
            <h4>4.4 ratings</h4>
            <h4>38mins</h4>
        </div>
    )
}


const Body = () => {
    return (
        <div>
            <div>Search</div>
            <RestaurentCard />
        </div>
    )
}

const Footer = () => {
    return (
        <div>
            <h1>Footer</h1>
        </div>
    )
}

const AppLayout = () => {
    return (
        <div className="app-layout">
            <Header />
            <Body />
            <Footer />
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<AppLayout />)
