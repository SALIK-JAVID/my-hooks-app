import react,{useState} from "react"


function Counter (){
    const [count, setCount] = useState(0);

    const increament = ()=>{
        setCount(count + 1);
    }
    const decrement = ()=>{
        setCount(count - 1);
    }
    const reset = ()=>{
        setCount(0);
    }


    return(
        <div className="counter-container">
            <p className="count-display">{count}</p>
            <button className="button" onClick={increament}>Increase</button>
            <button className="button" onClick={reset}>Reset</button>
            <button className="button" onClick={decrement}>decrement</button>
            

        </div>
    );
}
export default Counter