/*
export default function Course(info){
    return(
        <div>
            <h5>{info.title}</h5>
            <div>Duration: {info.duration}</div>
            <div>Fees: {info.fees}</div>
        </div>
    )
}
*/

export default function Course({title, duration, fees}){
    return <div className="course-card">
            <h5>{title}</h5>
            <div>Duration: {duration}</div>
            <div>Fees: Rs.{fees}/-</div>
    </div>
}