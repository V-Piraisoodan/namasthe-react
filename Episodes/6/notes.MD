# Monolith Vs MicroService Architexure

# Monolith Architexure
- Ore project/Application la Api connection, UI, Authendication, Db, notification system nu all codes ellame iruppathu.
- naama chinnadha oru button color change panaumna kooda whole project ah build,compile and deploy pannanum.

# MicroService Architexure
- ithula different service for different jobs.
- backend services thaniya irukum, ui ku thani, authendication service ku thani, db ku thani service nu ellame thaniya irukkum.
- intha ella microservices'um combined ah irukkum.
- each and every services has own jobs. and this is connected to each other.(like backend service db service kooda connect la irukum)
- this is called "Seperation of Concerns"
- ex: uber
- intha microservice la ui-react la irukum, backend-java la irukum, db ku vera nu endha architecture venumnalum use panniklam.

# React is the "UI microservice"

# useEffect
- inthis useEffect there are two arguments
- one is callback function, another one is dependency array.
- when the callback function is called ? 
- this is called after the component is render.


# CORS Policy
- browser block pannum nammala.
- localhost la irunthu vera public api ku call panna intha maari error varum.
- origin mismatch aguradhala ithu block pannnum.
- naama epdi idha sari pandrathu ?
- chrome la "Cors chrome extension" irukku adha use panni naama idha thavirkalam.

# Conditional Rendering

# useState
# const [state, setState] = useState();
# inga "state" "const" thana then eppadi ithu change aguthu ? ithu js rules ah break pannudha ??
- naame setState() la new data podum pothu whole component'um re-render agum,
- apdi re-render agum pothu alrdy irundha data poirum, naama pudhusa update panna value than "state" la irukkum.
- initial state la oru value irukum, naama "setState" la value change pannum pothu ithu andha particular "Component" ah call pannum so ithu re-render agum.
- ippadi re-render agum pothu new "Instance" create agum.
- so ippo state'oda value la new value irukum.
- ippo intha new "Instance" la irukkum "state"oda default value old "instance" la kudukkapatta value set seiyapadum
- old: const [state, setState] = useState("tree");
-- setState("fruit");
-- new "Instance" created
-- const [state, setState] = useState("fruit");
-- understood ? ippo inga default value "fruit" nu irukum, because this is new "Instance".

# diff algorithm
- ippo indha old and new Instance ah intha algorithm check panni pakkum.
- ippo oru header component irukku, ithula sidebar open and close ku oru button vaikrom.
- ippo initial ah andha button name "open sibebar", ippo andha button ah click panathu name change aguthu "close sidebar" nu.
- ippo state changed, and new instance is created.
- intha component'la all contents are same (like company logo, company name, home, about buttons ), only the button name is changed into "Close sidebar".
- so indha Diff algorithm ennena change agirukunu compare panni check pannum, and changes nadandha button ah mattum idhu update/change pannum.
- andha component la irukka all "console's" print agum, but dom'wise endha content change agirukko adhu mattum than dom la change agum, mathadhulam change agathu.
- naama input box la setState vaippom, appo naama type panna panna input box la value change agum, appo setState la data update aguradhala whole component ovvoru muraum ovvoru letter type pandrappaum re-render agum.

# filter pandrathuku main datava innoru state open panni adhula save pannikanum. filter logic see.