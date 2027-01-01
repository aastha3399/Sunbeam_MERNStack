import { useState } from "react"
import { authenticate } from "../services/users"

export default function Login(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleEmailChange = (e) => {
        setEmail(e.target.value)
    }

    const handlePasswordChange = (e) => {
        setPassword(e.target.value)
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault()
        const form = {email, password}
        try {
            const user = await authenticate(form)
            alert(JSON.stringify(user))
        }
        catch(err) {
            console.log("ERROR:", err)
            alert(err.message)
    }
}

    return<div className="border border-black p-2 d-inline-block">
        <form onSubmit={handleFormSubmit}>
            <h3>Login</h3>
            <div>
                <label>Email :</label>
                <input onChange={handleEmailChange} type="text"/>
            </div>
            <div>
                <label>Password :</label>
                <input onChange={handlePasswordChange} type="password"/>
            </div>
            <div>
                <input type="submit" value="Sign In"/>
            </div>
        </form>
    </div>
}