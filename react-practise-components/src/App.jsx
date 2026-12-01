
import { useRef } from 'react'
import './App.css'

import Overview from './components/Overview'
   
import  {Route, Routes }  from 'react-router-dom'
import Setting from './components/Setting'
import Users from './components/Users'
import UsersDetail from './components/UsersDetail'
import Nested1 from './components/Nested1'
import Nested2 from './components/Nested2'


function App() {
 const inpRef = useRef(null)
const handleFocus = ()=>{
inpRef.current.focus()
}



  return (
    <>
    <Routes>
  <Route path='/' element={<Overview/>}/>
  <Route path='Setting' element={<Setting/>}>
  <Route path='nested1' element={<Nested1/>}/>
  <Route path='nested2' element={<Nested2/>}/>
  </Route>
  <Route path='user' element={<Users/>}>
  <Route path='/user/users/:id' element={<UsersDetail/>}/>
  </Route>

    </Routes>

  
    </>
  )
}

export default App
