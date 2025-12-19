import { useState } from 'react'
import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Portfolio from './componants/Portfolio/Portfolio'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './componants/About/About'
import Layout from './componants/Layout/Layout'
import Contact from './componants/Contact/Contact'
import Navbar from './componants/Navbar/Navbar'
import Notfound from './componants/Notfound/Notfound'
let x = createBrowserRouter([
  {path:'' , element:<Layout/> , children :([
{index : true , element :<About/>},
{path : 'portfolio' , element : <Portfolio/>},
{path : 'contact' , element : <Contact/>} ,
{path : '*' , element : <Notfound/>}
  ])}
])
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RouterProvider router={x}/>
    </>
  )
}

export default App
