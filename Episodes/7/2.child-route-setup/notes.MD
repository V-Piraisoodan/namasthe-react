# Child routes
- namaku header and needed component static ah irukanum, inside component mattum change aganum.
- so naama {
    path: <AppLayout>
    } ah main ah vachikanum.
- matha routes ah <AppLayout> ku children ah set pannanum.
-    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                path: "/",
                element: <Body />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/contact",
                element: <Contact />
            }
        ],
        errorElement: <Error />
    },
- ipdi senja mattum namaku output varathu, condition podanum. (ithu old modal) (new modal la <Outlet/> podanum)
- {path === "/" ? body : path === "/about" ? about : path === "/contact" ? contact : errorpage } -- old modal

# Outlet
- naama ippo mela irukka all children path ah enga load pannuvom ?
# answer is "Outlet". this is the "Component", we get it from the "react-router-dom".
- intha outlet'um react-router-dom la irukum.
# import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
-    <div className="app-layout">
        <Header />
        <Outlet />  // this is the component so we write like this
    </div>



# how Outlet works ?
- when the url changes the particular component is render.
- <div className="app-layout">
        <Header />
        <Outlet /> 
    </div>
- naama <Outlet> nu podrom thana athu console element la irukkanu patha athu irukkathu, why ?
- becasue the original <About/> or <Contact/> component is replaced the <Outler/> component.
- so about or contact la irukka tags and elements than element la irukkum..


# Navication
- ipo naama button click panna path maranum and then corresponding page render aganum.
- naama <a> anker tag use panna koodathu, why ?
- react la page mattum than vera kamikanum, fulla reload panna koodathu.
- naama <a> tag use pandradhala full page reload aguthu, this is not good.
# so use the Link -- this is the "react-router-dom" component
-   <li><Link to="/" >Home</Link></li>
    <li><Link to="/about" >About</Link></li>
    <li><Link to="/contact">Contact Us</Link></li>
    <li>Cart</li>
- ithum same <a> tag maari than. <a> ku bhadhil <Link> nu poduvom, "href" ku bhadhil "to" nu poduvom avlothan vithiyasam.
- in this method only the particular component only render, not a full page render
- ex: the header is not rendered, the about, contact, home page only render.
- so we stop the unwanted re-render

# Link vs Anchor tag
- we use the <Link/> in react.
- and then we inspect and see this in element.
- but here it shows as <a> tag, why ?
- because browsers only understand standard HTML tags, so the <Link> is converted/ changed internally.








# two type of routing (routing vera rendering vera - this is routing)
# -- one is "Client side"
# -- another one is "Server side" ( "Server side routing" vera "Server side rendering" vera).

# Server side routing
# -- naama about click panathum server ku request pogum then about.html page server la irundhu get panni show pannuvom.
-- the react is client side routing.
-- naama client side'laye ellathaium vachirukom.server side la irunthu onnum yedukka mattom.









# Dynamic routing
- normal routing is we click the about page, home page, and contact page.
- Dynamic routing is "we define one template route like /product/:productId to render the same component with different data".
# -- URL Parameters (:param). A colon before a segment name in a route path marks it as a dynamic placeholder (e.g., /users/:userId) that captures whatever value appears in that spot.
# -- Parameter Extraction (useParams). Inside the rendered component, the useParams() hook reads the dynamic values from the URL as key-value pairs so you can fetch or display specific conten.
