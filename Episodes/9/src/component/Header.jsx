import { Link } from "react-router-dom";

const Header = () => {
    return (
        <div className="header-container">
            <img className="header-img" src="https://img.magnific.com/free-vector/food-shopping-logo-template-design_460848-10299.jpg" />
            <div className="header-items">
                <ul>
                    <li><Link to="/" >Home</Link></li>
                    {/* <li><a href="/about">About</a></li> dont use like this, dont use the <a> tag, this is reloads the whole page agian. */}
                    <li><Link to="/about" >About</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                    <li><Link to="/lazy-loading">Lazy Loading</Link></li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
};

export default Header;