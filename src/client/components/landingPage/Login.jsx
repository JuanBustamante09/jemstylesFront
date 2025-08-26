import { resourcesHome } from "../../resources/resourcesHome"
import '../../../assets/landingPage/css/login.css'
import axios from 'axios'
import { useState } from "react"
import { useNavigate } from "react-router-dom"
export function Login() {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [resUser, setResUser] = useState([])
  const navigate = useNavigate()
  const loginNewUser = async () => {
    try {
      const response = await axios.get('https://jemstylesback-production.up.railway.app/loginNewUser', {
        params: {
          user: user,
          password: password
        }
      });

      const userData = response.data[0]; // datos del usuario recibido

      if (!userData) {
        alert('No hay datos coincidentes');
      } else {
        // Validar directamente con userData, no con resUser
        if (userData.email === user && userData.password === password) {
          setResUser(userData); // actualizar estado si quieres
          navigate('/paneladmin');
        } else {
          alert('Credenciales incorrectas');
        }
      }
    } catch (error) {
      console.error("Error al visualizar:", error);
    }
  };

  return (
    <div className="contain__login">
      <div className="form__login">
        {/* <img src={resourcesHome.logo} alt="" className="reference-logo__login"/> */}
        <h2 className="title__login">Login</h2>
        <div className="form-control__login">
            <input type="email" placeholder="Email" onChange={(event) => {setUser(event.target.value)}}/>
            <input type="password" placeholder="Password" onChange={(event) => {setPassword(event.target.value)}}/>
            <a href="" className="reset-password__login">¿Has olvidado tu contraseña?</a>
            <button className="btn__login" onClick={loginNewUser}>Iniciar Sesion</button>
            <a href="" className="register-user__login">Crear una cuenta</a>
        </div>
        
      </div>
    </div>
  )
}

