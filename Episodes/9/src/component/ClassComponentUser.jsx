import React from "react";
import ChildComponent from "./ClasscomponentChild";

class UserClass extends React.Component {
    constructor(props) {
        super(props)
        console.log({ props });

        this.state = {
            count: 0,
            count1: 0,
            count2: 0
        }
        console.log("Parent Constructor")
    }


    componentDidMount() {
        console.log("Parent componentDidMount")
        this.timer = setInterval(() => { console.log("hi") }, 1000);
    }

    componentDidUpdate() {
        console.log("Parent componentDidUpdate")
    }

    componentWillUnmount() {
        clearInterval(this.timer)
        console.log("Parent componentWillUnmount");
    }

    render() {
        console.log("Parent Render")
        const { name, email } = this.props; // destructuring
        const { count, count1 } = this.state; // destructuring
        return (
            <div>
                <h1>This is class based component.</h1>
                <h2>Name: {name}</h2>
                <h2>Email: {email}</h2>
                <h2>Age: {this.props.age}</h2>
                <h3>Count: {count}</h3> {/* destructuring method to access the state */}
                <h3>Count1: {count1}</h3>
                <h3>Count2: {this.state.count2}</h3> {/* direct method to access the state */}

                {/* see ex:1 => Never Update the count directly like count= this.state.count + 1 , without using setState */}
                {/* see ex:2 => and dont use multiple this.setState, one single this.setState is enough and inside this use the more state to update. */}

                {/* <button onClick={() => {
                    count= this.state.count + 1
                }}>
                    Wrong method
                </button> */}


                {/* ex:1 */}
                <button onClick={() => {
                    // Never Update the count directly like count= this.state.count + 1 , without using setState
                    this.setState({
                        count: this.state.count + 1
                    })
                }}>
                    Update Count1
                </button>

                {/* ex:2 */}
                <button onClick={() => {
                    this.setState({
                        count: this.state.count + 1,
                        count1: this.state.count1 + 2,
                        count2: this.state.count2 + 3,
                    })
                }}>
                    Update All Count
                </button>

                <ChildComponent name={"first"} />
                {/* <ChildComponent name={"second"} /> */}
                {/* <ChildComponent name={"third"} /> */}
            </div>
        )
    }
}

export default UserClass;
