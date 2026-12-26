# this is "class based component" tutorials

- this is old method.
- modern days we do not used.
- but we know this also.
- old projects are written in old class method, so we must to know this.
- many company ask this "class based component" questions in intervew, becasue they using old class based projects.
- adhanala avanga requirements ku keppanga.

# what is the Class and Functional Components
- In React, functional components are plain "JavaScript functions" that return UI elements, 
- Whereas class components are ES6 classes that "extend" "React.Component" and require a "render()" method.(and the class component is the js "Class")
- the "Functional Component" normally returns the jsx.
- inthe "Class Component" this is "entends" with "React.Component" and this is using the "render()" method to return the jsx.

# How we know this is a class based component
- class UserClass extends React.Component {
}
- naama oru class create pandrom, then "extends React.Component" nu poduvom. (ipdi podradhala react ku idhu oru class based component nu solludhu)
- class UserClass extends React.Component {
    render(){
        return <div>Hi</div>
    }
}

# How to pass value in class component
- function based components la "props" irukkum.
- class based compoents la naama "constructor" use pannanum
- values naama pass pandrathu same than (<UserClass name={'Myname'}/>)
- Ex: class UserClass extends React.Component {
    constructor(props) {
        super(props)
        console.log({ props });
    }
    render() {
        return (
            <div>
                <h1>This is class based component.</h1>
                <h2>Name: {this.props.name}</h2>
                <h2>Email: Test@gmail.com</h2>
            </div>
        )
    }
}
- naama contructor use pannanum, class kulla irukka constructor ah naama seperate ah call panna theva illa.class call agurapo seperate instance create agum appo constructor automatic'ah ve call agikum, and values(props) ah athu vachikum.
- constructor'kulla naama "super(props)" use pananum, ithu use panlana props ah access panna mudiyathu.
- and naama "this" keyword use panni intha values ah get pannikalam.
- when the instance is created first contructor than call agum, apram than render() call agum..
(console panni paaru therium.render la oru console constructor la oru console vachi paaru therium.)

# destructuring
- naama render() ku keela namma props ah destructuring pannikkalam.
- ex:   constructor(props) {
        super(props)
    }
    render() {
        const { name } = this.props; // destructuring
          return (
            <h2>Name: {name}</h2>
        )
    }


# states
- function based la naama Hook (useState) use panvom.
- class based ku example keela irukku.
- in class based component also when the state is updated the component is re-rendered.
- ex: 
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



# the rendering priority
- when the "class" is Loading in browser or the class is render in browser the "constructor" is first call and then the "render()" is called.
- class la irukka contructor la irukkurathu than mudhal la work agum.
- constructor la oru console.log("constructor") poduvom.
- then render() ku keela console.log("render") intha maari poduvom.
- ippo naama intha component run agum pothu pathomna namaku "constructor" first print agum then "render" print agum..
- ithu code la irukku "UserClass" component la iruku.. refer panniko..

# chils vs parent priority
- ippo naama oru component la innoru component ah import pandrom..here ippo priority or yethu first run agum ?
- ipo parent la irukku constructor mudhal la run agum then "render()", then child "constructor" and then childs "render()".

# compoentDidMount
- the class is render the "constructor" is called then the "render()" is called and then this is/ this class is completely mount into dom/browser then the "compoentDidMount" is called.
- this is the order which is call first and the working order.


# ippo Parent and child rendulaum "compoentDidMount" irundha adhu epdi work agum? which one is render first ? give the render order..
- parent Constructor -> parent render() -> Child Constructor -> Child render() -> child compoentDidMount -> parent compoentDidMount
- why this order ? why child compoentDidMount render before parent compoentDidMount ?
- first we need to understand the class render procedure.
- in any class initially the constructor is called, and then render() is called after the render() is fully called/render then only the "compoentDidMount" is called.
- here the child component is imported inside the render() method.. so <div/> <h1> <ChildComponent/> ithellam render() kulla irukku, so ithellam fulla render anathan "compoentDidMount" render agum.
- so class compoent la irukka ellame render anathan parent "compoentDidMount" work agum.understand.
# - the below is the output i got form console in browser
"Parent Constructor"
"Parent Render"
"Child Component contructor"
"Child Component render"
"Child ComponentDidMount"
"Parent componentDidMount"


# why componentDidMount ?
- this is used to "make api calls".
- naama "functionl based component" la "useEffect" kulla api cal panvom thana andha maari "class based component" la ithu use agum.
- other apps waiting for api calls then only render the page, athuvara page blank/white ah irukkum.. but in reach the component is first render and show the data, and then hit the api call and then fill/show the details in the page.
- user ku good experience irukum.. so idhanala than naama useEffect and componentDidMount ithellam use pandrom..


# ippo same component or multiple component run agum pothu yethu eppadi work agumnu pakkanum.
- component life cycle la 2 phase irukku.
- one is Render phase (Constructor and render()) and another one is Commit phase (componentDidMount)
- parent component kulla 2 or more children irukunu vachippom, first render phase run agum then commit phase run agum.
- ex:   <ChildComponent name={"first"} />
        <ChildComponent name={"second"} />
        <ChildComponent name={"third"} />
    - intha mathiri parent component kulla same or any two or more child component call pandrapo enna agum.

- output is

Parent Constructor
Parent Render

first Child Component contructor
first Child Component render
second Child Component contructor
second Child Component render
third Child Component contructor
third Child Component render

first Child ComponentDidMount
second Child ComponentDidMount
third Child ComponentDidMount

Parent componentDidMount

- inga mudhal la Render phase ellame child ku nadanthuruchi then apram tha ella child'oda Commint phase'um onna ore Batch la run agirukku.
- inga multiple child irundhalum adhoda Commit phase ore Batch la run agirum. (10000 irundha kooda).
- because the dom is first initialized in Render phase, then api call is occur inthe Commit phase so any dom manipulation or any dom change happens then this is done in this Commit phase, so this is run after the Render phase..


# another explanation for componet life cycle (mounting, update, unmounting)
# Mounting
- here first Render phase --> the "Constructor" is called and then the render() is called... 
- second is Commit phase --> "React updates the Dom and refs" and "componentDidmount" is work (this is call the api request)..
- the "api request" and the "setState" is happens in "componentDidmount".. (v.v.v.v.v.v.v.v important)
- ex: when the component is render, 
- # the contructor is called first. (this is first step)
- inside the constructor the default state values are there. so those are setup the starting values. in this step react gets ready to make page.
- # the render() (planing step)
- this is decide to what to show on the screen. this is not render anything just planned what things to show on screen.
- # React updates the Dom and refs (Commit phase)
- here the default value set in the contructor is showing here.
- ex: the default name is "sanjay" in state means this is showing.
- or we type in the jsx means directly that values are showing.
- naame div or h or any tag pottu naama yedhachi wrtie pannirundha adhu apdiye render <div>arun</div> agum.suppose <div>{name}</div> indha mari potrundha namma default value "sanjay" render agum.
- # componentDidmount (last step)
- ippo intha step'la na yedhachi setState pottu update pannuven.
- ippo inga setState la pottadhum yethum page'la render agathu.
- idhula naama update panna value ellam "update" component life cycle'la than update agum. see below.




# Update (ithulaum Render phase and Commit phase irukku)
- and if any props or state changes then the "componentDidUpdate" is works..
- "componentDidmount" la api request kudupom intha request namaku response kudukkum, then indha request naama setState moolama state la store pannuvom.
- ipdi state variable change agum pothu component re-render agum, then new value show agum. ithellam "componentDidUpdate" la nadakkum.
- # Render Phase
- setState or Props or forceUpdate() ithula yedhachi onnu naama pannuvom, ithuthan triggers.
- ipdi yedhachi change agum pothu adhu render phase ku varum.
- inga contructor la vela seiyathu, direct ah render() phase ku pogum. inga enna changes agirukunu pakkum, and new plan podum yedha show pandrathunu.inga yethum screen la redner agathu, just enna change agiruku enna naama show pannanum nu plan podum.
- # React updates DOM and refs
- ippo enna changes nadanthuruko athu show agum.
- changes ana part mattumtha dom la update agum.matha endha element'um update agathu.
- # componentDidUpdate
- ithu new changes ellam update anathuku apram call agum.
- new changes anathuku apram naama yedhachi seiradha irundha inga senjiklam.


# Unmounting (componentWillUnmount) --> Cleanup Process
- naama currently oru component'la iruppom, adhula irundhu vera component'ku switch agum pothu intha function call agum.
- current component "Home"la irundhu "About us" page ku na ippo move panna poren.
- "About us" page button click panniten ippo  "About us" page ku porathuku munnadiye "Home" page la irukka "componentWillUnmount" call agum, then ithukapram than "About us" page ku pogum..




# extra points
- # naama componentWillUnmount yen seinum ?
- naama yedachi setInterval() use pannomna adhu vera component/page ku ponalum adhu theva illama oaditte irukkum.
- so idha stop pandrathuku than componentWillUnmount use aguthu. -- simply called cleanup process.
- # useEffect la epdi idha clear pandrathu
- same useEffect kulla naama setInterval() use panvom, then naame athulaye return()=> {} pottu clear pannidanum.
- ex: useEffect(()=>{
const timer = setInterval(()=>{console.log("hi)},1000);

return ()=> {
    clearInterval(timer);
}
},[])



# homework -- reseach and find the results.
# useEffect la yen async poda koodathu and componentDidMount laum async use panlama venama parru
# why super(props) podanum