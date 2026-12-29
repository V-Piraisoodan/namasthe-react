import React from "react";

class ChildComponent extends React.Component {
    constructor(props) {
        super(props)
        console.log(this.props.name + " " + "Child Component contructor");
    }

    componentDidMount() {
        console.log(this.props.name + " " + "Child ComponentDidMount")
    }

    render() {
        const { name } = this.props;
        console.log(this.props.name + " " + "Child Component render");
        return (
            <div>
                <h1>This is class components child component.</h1>
                <h1>Name: {name}</h1>
            </div>
        )
    }
}

export default ChildComponent;