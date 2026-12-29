# Hook (Custom Hook and Normal Hook)
- all custom and normal hook is start from "use". naama custom ah make panalum use nu pottu than name vaikkanum.
- use podrathu compulsory illa but ithu good practise.
- the hook is a normal utility function/ helper function.
- nama oru function ah make panni vachipom adha thevapadra place la call panni use pannipom, thats it.
- idha naama utils folder kulla create pannikalam. ithu compulsory illa but best practise.
- Normal hook react la already irukum, ex: useState, useEffect etc.
- # Custom Hook --> this is not neccesary, but we make custom hook then our code is more readable,more modular, more reusable.
- file name'laum use nu pottu than name podanum.ex: useGettingName.jsx.
- function name'laum use nu podanum. ex: const useGettingName = () => {}
- "use" podrathu compulsory ila but ipdi potta easya vera developer ku purium.



# and namma app ah naama build pandrom, apdi build pandrapo ore oru file ah build agum, apdi build pannama small small piece ah build pannanum.
- this process is called "Chunking", "Code Splitting", "Dynamic Bundling", "Dynamic import", etc etc. much more names are there.
- why this ?
- ore file la perusa irundha browser la load agurathuku romba time agum..
- ex: bus booking app - bus booking, train booking, flight booking..ithula ovvonnum ovvouru chunk ah make panna nalla irukkum.
- bus booking files/ component oru chunk and train booking files/ component oru chunk and flight booking files/ component oru chunk ipdi panna ithellam seprate js file ah load agum.
- so idhanai naama "Lazy Loading" moolama pannalam. idhai "On Demand Loading" nu kooda sollalam.
- naama normal ah import seiyama lazy loading moolama import seiyanum.
- so naama "train booking" ku lazy loading podrom nu vachippom, ippo bus booking page default ah open agum, so bus booking page mattum than render agum, train booking load/render agathu.
- naama andha train booking page ku pona mattumtha render/load agum.
- idhanala naama thevallama neraya pages render/load aguradha stop pandrom. theva illadha api calls, page render ithellam save pandrom.
- react'oda function than indha "lazy loading", so we import this from "react".
- lazy la oru callback function iruku, athukulla than naama endha component ah thevapadrapo load pannanumo adhoda path ah podanum.
- # ex: lazy(()=> import(./path));
- inga lazy kulla oru callback function irukku, and import kulla oru function irukku (import()).
- intha import naama normal ah import panvome andha maari import illa..ithu oru function..intha fucntion kulla naama path ah podanum.
- ippo naama andha train booking button ah click panna network la new js file show agi load agum..(ithu somthing went wrong nu varum, ithu prachana illa, seperate file la open achina pothum(we resolve this in future).. idhu network la poi js file choose panna therium).
- naama ippo indha smoething went wrong issue va resolve pannanum, naama route la Suspense use pannanum.
- # Ex: {
        path: "/lazy-loading",
        element: <Suspense fallback={<div>Lazy Loading fallback....</div>}><LazyLoadingComponent /></Suspense>
    },
- and naama ithula fallback poduvom, indha component (<LazyLoadingComponent/>) render aga konjam late agalam, so athu vara page summa irundha nallarukadhu so naama "loading" screen or any other jsx pottuklam..intha fallback la jsx than poda mudium, vera yethum poda koodathu..