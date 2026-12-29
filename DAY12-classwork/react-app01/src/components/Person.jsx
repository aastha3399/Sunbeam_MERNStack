import AasthaImg from '../assets/Aastha_profile.png'
import Course from './Course.jsx'

export default function Person(){
    const name = "Aastha Patil"
    const age = 20
    const address = "Kolhapur"

    return (
        <div>
            <img src={AasthaImg} alt="AasthaImg" width={250}/>
            <h4>{name.toUpperCase()}</h4>
            Age : {age} <br/>
            Address : {address}
            <hr/>
            <Course title="MERN Stack" duration={80} fees={14000.0}/>
            <Course title="Full Stack" duration={50} fees={12000.0}/>
            <Course title="Agentic AI" duration={120} fees={20000.0}/>
            <Course title="IOT" duration={30} fees={10000.0}/>

        </div>
    )
}