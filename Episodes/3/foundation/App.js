import React from "react";
import ReactDOM from "react-dom/client";

// React.createElement --> gives the react Element (this is object) --> this object is render in html element
// the below is creating a element using the core React
const parent = React.createElement("div", { id: "parent" }, "Hello World Code")

// this is creating a element using the JSX
const jsx = <h1 id="parent">Hello World Code from JSX</h1>

// console la rendume same object ah than print agum.
console.log(parent);
console.log(jsx);

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(jsx)

// jsx is converted in --> React.createElement (using babel, babel than ipdi convert panuthu) --> and this is gives react Element(obj) --> this object is render in html element


// single line la yeludhanumna 
const singleLine = <h1 id="parent">Hello World Code from JSX singleLine</h1>

// multiple line la yeludhanumna use ()
const multipleLine = (<h1
    id="parent">
    Hello World Code from JSX
</h1>)
//  -- () intha symbol podanum illana babel ku compile pandrapo confuse agum
// -- enga start aguthu enga mudiuthunu babel ku theriyama pogum.

// the both (singleLine and multipleLine) above is the called react Element


// ---------------------

// return potta {} podanum
const JSXFunction = () => {
    return <h1>Hi JSXFunction</h1>
};

// ipdium podalam
const JSXFunction1 = () => (
    <h1>Hi JSXFunction</h1>
);

// single line method
const JSXFunction2 = () => <h1>Hi JSXFunction</h1>


// ---------------------------

// react element vs react component

const reactElement = <h1 id="parent">Hello World Code from JSX ReactElement</h1>;

const ReactComponent = () => <h1 id="parent">Hello World Code from JSX ReactComponent</h1>;

// ----------------------------

// how to render react component in root
root.render(reactElement)
root.render(<ReactComponent />)
// component ah render seirapo < /> intha symbol podanum



// ------------------------------
// what is component composition
// oru component ah innoru component kulla use pandrathu than component composition
const Title = () => {
    return <h1>Title</h1>
};

const FullPage = () => {
    return (
        <div>
            <Title />
            <h1>Body</h1>
            <h1>Footer</h1>
        </div>
    )
}

root.render(<FullPage />)


// -----------------------------
// we write the js code inside the jsx
const number = 5;
const Example1 = () => {
    return (
        <div>
            <h1>{number}</h1>
            <h2>total: {5 + 5}</h2>
        </div>
    )
}
root.render(<Example1 />)


// ----------------------------
// write the reactElement into the ReactComponent
const reactElement1 = <h1 id="parent">Hello World Code from JSX ReactElement --</h1>;
const Example2 = () => {
    return (
        <div>
            {reactElement1}
        </div>
    )
}
root.render(<Example2 />)


// ----------------------------
// write the reactElement into the reactElement
const element = <span>Hi Helloww</span>
const reactElement2 = <h1 id="parent"> {element} Hello World Code from JSX ReactElement</h1>;
const Example3 = () => {
    return (
        <div>
            {reactElement2}
        </div>
    )
}
root.render(<Example3 />)




// ----------------------------
// write the reactcomponent into the reactElement
const Example4 = () => {
    return <div>Hi Hellow</div>
}
const reactElement3 = (
    <div>
        <Example4 />
        <div id="parent"> Hello World Code from JSX ReactElement</div>
    </div>
);
root.render(reactElement3)


// ----------------------------
// sanitizing the code
const apiData = "api data from api"// or api.getData(); // get any data from api
// this api having the malciouse data or script
// this data/script runs into my browser and steel our information
// this is run insdie the jsx
// the jsx is more powerfull, inside the jsx the malcious data/script is won't work/run.
// the jsx is sanitize our data and render the data
// so the jsx is safely render, because this is "sanitizing the code".
const reactElement4 = (
    <div>
        {apiData}
        <div id="parent"> Hello World Code from JSX ReactElement</div>
    </div>
);
root.render(reactElement4)


// ----------------------------
// Many ways to Call the component
const ReactCompoment = () => (
    <div id="parent"> Hello World Code from JSX ReactElement</div>
);

// {} ithu pottal return podanum, adhu podalama mela irukura maari () ithukulla code write panni return podama vittuklam
// but rendume re
const ReactCompoment1 = () => {
    return (
        <div>
            <ReactCompoment />
            {ReactCompoment()} {/* here this is functional component, and this is like normal js function so we call like this also */}
            <ReactCompoment></ReactCompoment>
        </div>
    )
}
root.render(<ReactCompoment1 />)
