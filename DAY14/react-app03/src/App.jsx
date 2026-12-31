import { useState } from 'react'
import Counter from "./components/Counter"
import CountryList from "./components/CountryList"
import Login from "./components/Login"
import BookList from "./components/BookList"

function App() {
  return(
    <div>
      <main className='container'>
        <h1>Hello React!!!</h1>
        <hr/>

        <Counter/>
        <hr/>

        <CountryList/>
        <hr/>

        <Login/>
        <hr/>

        <BookList/>
        <hr/>
        
      </main>
    </div>
  )
}

export default App
