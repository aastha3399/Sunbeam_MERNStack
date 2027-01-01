import { useState } from 'react'
import Counter from "./components/Counter"
import Login from "./components/Login"
import BookList from "./components/BookList"

function App() {
  return(
    <div>
      <main className='container'>
        <h1>Hello React!!!</h1>
        <hr/>

        {/* <Counter/>
        <hr/>
          */}
        <Login/>
        <hr/>

        <BookList/>
        <hr/>
        
      </main>
    </div>
  )
}

export default App
