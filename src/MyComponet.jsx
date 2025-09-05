import React,{useState} from "react"; //importing react useState from react.




function MyComponent (){
const [name, setName] = useState("GUEST");//initial state=GUEST
const [age, setAge] = useState(0);
const updateName = () => {
    setName("SALIK JAVID")
    // name("salik javid")
}
const updateAge = () =>{
    setAge(age + 1);
}


return (
    <div>
        <p>Name:{name}</p>
        <button onClick={updateName}> Set name:</button>

        <p>Age:{age}</p>
        <button onClick={updateAge}> Increament age:</button>
    </div>
);

}
export default MyComponent