import Login from './Pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './Pages/Student/Student.Home'
import AdminHome from './Pages/Admin/Admin.Home'
import { AuthProvider } from './Context/AuthContext'
import Invitation from './static/Invitation.jsx'
import Form from './Pages/Alumini/Alumini.Form.jsx'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='temp' element={<Form />} />
          <Route path='/student/home' element={<HomePage />} />
          <Route path='/admin/home' element={<AdminHome />} />
          <Route path='/invitation/accept/:id' element={<Invitation />} />
          <Route path='/temp' element={<Form />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App