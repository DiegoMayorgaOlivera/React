import React, {UseState} from 'react'

// Componente ImputText que maneja un campo de texto y muestra lo que el usuario escribe
const ImputText = () => {

    // Estado para almacenar el texto ingresado por el usuario
    const [texto, setTexto] = React.useState("")

    // Función para manejar el cambio en el campo de texto
    const manejarCambio = (evento) => {
        setTexto(evento.target.value)
    }
    
    return (
    <div>
        {/* Campo de texto controlado */}
        <input
            type="text"
            value={texto}
            onChange={manejarCambio}
            placeholder='Escribe algo...'
        />
        <p>Has Escrito: {texto}</p>
    </div>
    )
}

export default ImputText
