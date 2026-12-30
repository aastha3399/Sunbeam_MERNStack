import { useState } from 'react'
import Person from './components/Person'
import Header from './components/Header'
import Footer from './components/Footer'


function App() {
  return(
    <div>
      <Header/>
      <h1>Hello, React</h1>
      <div>This is my first react application</div>
      <hr/>
      <Person/>
      <Footer/>
    </div>  
  )
}

export default App
