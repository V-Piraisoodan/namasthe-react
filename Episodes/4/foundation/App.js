import React from "react";
import ReactDOM from "react-dom/client";


// inline css
const headerStyle = {
    backgroundColor: 'green',
    border: '1px',
    color: 'green'
}
// method1
const HeaderInline1 = () => {
    return <h1 className="header" style={headerStyle}>Title</h1>
};

// method2
const HeaderInline2 = () => {
    return <h1 className="header" style={{ backgroundColor: 'green', border: '1px', color: 'green' }}>Title</h1>
};


// -----------------------


const Header = () => {
    return (
        <div className="header-container">
            <img className="header-img" src="https://img.magnific.com/free-vector/food-shopping-logo-template-design_460848-10299.jpg" />
            <div className="header-items">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
};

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
