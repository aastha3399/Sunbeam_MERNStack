import {toast} from 'react-toastify'

export default function CounterV1(){
    
    function handleIncrClick(){
        toast.success("Increment Button Clicked!")
    }
    function handleDecrClick(){
        toast.error("Decrement Button Clicked!")
    }
    function handleResetClick(){
        toast("Reset Button Clicked!")
    }
    function handleChange(e) {
        console.log("Text: ", e.target.value)
    }

    return <div>
        <h3>Counter V1</h3>
        <p>No counting only alerts</p>
        <div>
            <input type="text" onChange={handleChange}/>
        </div>
        <button onClick={handleIncrClick} className="btn btn-success m-2">Increment</button>
        <button onClick={handleDecrClick} className="btn btn-danger m-2">Decrement</button>
        <button onClick={handleResetClick} className="btn btn-primary m-2">Reset</button>
    </div>
}