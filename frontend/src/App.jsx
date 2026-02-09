import { useState } from 'react';
import Users from './components/Users';
import AddUser from './components/AddUser';
import UpdateUser from './components/UpdateUser';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'
function App() {
 

  return (
    <>
    <BrowserRouter >
    <Routes>
      <Route path='/' element={<Users />}>

      </Route>
      <Route path='/addUser' element={<AddUser />}>

      </Route>
      <Route path='/update/:id' element={<UpdateUser />}>

      </Route>
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
