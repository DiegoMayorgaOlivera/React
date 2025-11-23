import React, {useState} from 'react'
import LogIn from './07.1. LogIn.jsx'
import LogOut from './07.2. LogOut.jsx'

// Componente Sesion que maneja el estado de inicio de sesión
const Sesion = () => {

    // Estado para rastrear si el usuario está logueado o no
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);

    // Renderizado condicional basado en el estado de isLoggedIn
    return (
        <div>

            {/* Muestra LogIn o LogOut según el estado */}
            {isLoggedIn ? <LogOut /> : <LogIn />}
            <button 
                onClick={() => setIsLoggedIn(!isLoggedIn)}
            >

                {/* Cambia el texto del botón según el estado */}
                {isLoggedIn ? 'Cerrar Sesión' : 'Iniciar Sesión'}
            </button>
        </div>
    )
}

export default Sesion
