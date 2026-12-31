/*
//
export default function CountryList(){
    const countries = ["India", "SriLanka", "Singapore", "Dubai", "Nepal"]
    return <div>
        <h1>Country List</h1>
        <ul>
            <li>{countries[0]}</li>
            <li>{countries[1]}</li>
            <li>{countries[2]}</li>
            <li>{countries[3]}</li>
            <li>{countries[4]}</li>
        </ul>
    </div>
}
*/

/*
export default function CountryList(){
    const countries = ["India", "SriLanka", "Singapore", "Dubai", "Nepal"]
    const itemList = []
    for (const country of countries)
        itemList.push(<li>{country}</li>)
    return <div>
        <h1>Country List</h1>
        <ul>
            {itemList}
        </ul>
    </div>
}
*/

export default function CountryList(){
    const countries = ["India", "SriLanka", "Singapore", "Dubai", "Nepal"]
    return <div className="border border-black p-2 d-inline-block">
        <h1>Country List</h1>
        <ul>
            {countries.map(item => <li key={item}>{item}</li>)}
        </ul>
    </div>
}