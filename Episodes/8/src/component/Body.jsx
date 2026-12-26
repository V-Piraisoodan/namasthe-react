import UserClass from "./ClassComponentUser";
import RestaurentCard from "./RestaurentCard";

const Body = () => {
    return (
        <div className="body-container">
            <div>Search</div>
            <RestaurentCard />
            <UserClass name={"Class Name"} email={"test@gmail.com"} age={27} />
        </div>
    )
}

export default Body;