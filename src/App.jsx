import {BrowserRouter,Routes,Route} from "react-router-dom"
import { AuthProvider} from"./context/AuthContext"
import Login from "./pages/Login"
import  Register from "./pages/Register"
import Dashboaed from"./pages/Dashboard"

function App(){
  return(
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login/>}/>
          <Route path="/register" element ={<Register/>}/>
          <Route path="/dashboard" element ={<Dashboaed/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
export default App