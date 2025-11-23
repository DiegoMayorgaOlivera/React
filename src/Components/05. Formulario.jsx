import React, {useState} from 'react'

// Componente Formulario
const Formulario = () => {

    // Estado para los datos del formulario
    const [formData, setFormData] = useState({nombre: '', apellido: ''})

    // Función para manejar cambios en los campos del formulario
    const manejarCambio = (evento) => {
        const {name, value} = evento.target;
        setFormData(prevState => ({
            ...prevState, [name]: value
        }))
    }

    // Función para manejar el envío del formulario
    const manejarSubmit = (evento) => {
        evento.preventDefault();
        console.log(`Nombre: ${formData.nombre}, Apellido: ${formData.apellido}`)
    }
    
    // Retorno del componente
    return (
        <form onSubmit={manejarSubmit}>
            
                {/* Campos del formulario */}
                <input 
                type="text" 
                name='nombre'
                placeholder='Escribe tú nombre'
                value={formData.nombre}
                onChange={manejarCambio}
                />

                {/* Campo para el apellido */}
                <input 
                type="text" 
                name='apellido'
                placeholder='Escribe tú apellido'
                value={formData.apellido}
                onChange={manejarCambio}
                />

                {/* Botón de envío */}
                <button 
                type='submit'
                >
                    Enviar
                </button>
        </form>
    )
}

export default Formulario
