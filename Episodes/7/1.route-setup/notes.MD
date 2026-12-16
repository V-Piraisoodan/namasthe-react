# when the useEffect call ?
# 1). No dependancy array
- ex: useEffect(()=> {console.log("hi)})
- every component render ku apram useEffect call agum. (after every of component render then this is called.)
- naama endha component la vachirukamo andha component render agum pothu ithu call agum.
- ithu re-render achina again ithu call agum. 
- if no dependancy array the useEffect is called on every render.
- Header component la naama login button or yedhachi press panna component re-render agum, so apdi render agurapo intha useEffect'um call agitte irukkum.

# 2). With empty array []
- ex: useEffect(()=> {console.log("hi)}, [])
- initial component render la mattum call agum, athukapram call agathu.
- naama ippo Header component la yedhachi button click panna intha component re-render agum ana intha hook again call aguthu.

# 3). With value inside the array [value]
- ex: useEffect(()=> {console.log("hi)}, [value])
- component initial ah render agurapo normally render agum.
- then intha dependency array value update/ change achina appo again call agum.
- value change/update agalana call agathu.


# useState
# Best practises
- useState ah eppaum top la write pannunga, apotha pakka nallarukum.
- and if condition kulla yeludha vendam.
- ex: if( condition) {const [state, setState] = useState("");} 
- "if condition" mattum illa endha "condition" kullaum indha useState ah write panna koodathu.
- and "for loop" and function kullaum write panna koodathu.
- only higher level/ first level la than eludhanum.



# react-router-dom
- first import the "createBrowserRouter" from "react-router-dom";
- then create the "Router configuration" and pass it into the "createBrowserRouter".
- what is "Configuration" - some information that will define what happening into the specific route.
- ex: const appRouter = [{ path : "/", element: <Component/>}];
- ipo indha "appRouter" ah mela irukka maari config pandradhala mattum ithu work agathu, idha render agurathuku pass/provide pannanum.
- intha route configuraion ah provide pandrathuku onnu irukku athuthan "RouterProvider".
- idhu react-router-dom install seirapove ithum install agum, so idhanai naama import pannikanum.
# import { createBrowserRouter, RouterProvider } from "react-router-dom";
- indha "RouterProvider" ku than namma config data va provide pannanum, then intha "RouterProvider" namma app ku intha routes ah provide pannum.
# root.render(<RouterProvider router={appRouter} />)
- approuter -> RouterProvider -> reactApp

# Error Page
- thappana or wrong url type panna namakku "page not found" page kamikanum.
- ex:  [{
        path: "/",
        element: <AppLayout />,
        errorElement: <Error />
    }]
- intha mathiri main path "/" la naama error page pottukalam.
- thappana url type pandrapo ithu show agum.
# import { useRouteError } from "react-router-dom";
- intha "useRouteError" use pannium naama exact error ennanu pathu user ku sollalam.
- console.log(useRouteError); ipdi potta enna error nu namaku therium, adha exact ah user ku sollalam.
- network error or wrong url path etc etc apdinu naama sollalam.
