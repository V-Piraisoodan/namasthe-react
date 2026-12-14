# create a src folder
# App.js file ah src folder la pottukanum
# then setup.html la path mathikanum (src="./src/App.js"),, before (src="./App.js")
# component name (Header.js or Header.jsx) ithula yedhunalum use pannikalam.

# two type of [export/import] is there 
# i). Default export (file la ore oru vishyatha mattum export panna mudium)
-- naama general ah class ah export pannuvome athellam default export than
-- ex: export default HeaderComponent
-- oru file la ore oru default export than work agum
-- multiple default export use panna error kamikkum
-- ex: export default HeaderComponent and export default ButtonComponent (it show error)
-- *** idha matha place la import seirapo [import HeaderComponent from "./component";] indha mathiri seinum.
# ii). Named export
-- naame oru file la neraya variables/json/data/component vachirupom
-- naama ithu ellathaium export seinum, so named export use agum
-- ex: export var number = 10; export const obj = {a: "apple"}
-- *** idha matha place la import seirapo [import { number } from "./component";] indha mathiri curley braces kulla pottu import seinum.

# named Component export and import
export const Component;
import {Compoent} from "path";

# default Component export and import
export default Component;
import Component from "path";


# Hooks - What is hooks ?
- this is the normal js utility function
- this function comes with some super powers
- this function having some logic behind the scenes
- there are multiple hook functions
- the useState() and useEffect() is most used hooks

# useState
- whenever the state Variable updates the react re-render the particular component.
- if inside the Header Component the setState is worked then the particular header component only re-render, not the body, footer component is re-render.
- fulla andha component la irukka ellame re-render agum. suppose console.log yedhachi vachirundha kooda athum print agum.

# Reconciliation Algorithm (React Fiber) (Refer fully - this is not real information)
# why React is so fast ? -- this Algorithm is used to running fast
- react.16 update la intha Algorithm launch achi.
- this Algorithm is called "React fiber".
- this is new way to finding the differentiation and updating the dom.(refer)
- findout the different html is so tough, but finding the difference btw two object is easy.
- naama yedachi change panna react old virtual dom and new virtual dom ah compare panni pakknum.
- then next new dom'ah actual dom la update pannum.
- state variables la endha change nadanthalum odane intha process nadakkum.
- thats why useState or useEffect la nadakura changes odane change aguthu.
- react continuously watching this, if any changes occur find the difference and update the ui.
- state la setState ah naama eppo cal pandramo appo react algorithm vela seiya arambichidum.

# correct explanation
- Reconciliation is how React figures out what changed between the previous UI tree and the new one so it updates only what's needed.
