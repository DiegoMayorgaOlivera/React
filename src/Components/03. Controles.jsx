import React from 'react'

// Creamos el componente Controles que recibe setContador como propiedad
const Controles = ({setContador}) => {

    // Retornamos los botones para controlar el contador
    return (
        <div>
            {/* Botón para incrementar el contador */}
            <button
            onClick={() => setContador(prev => prev + 1)}
            >
                Incrementar
            </button>
            {/* Botón para decrementar el contador */}
            <button
            onClick={() => setContador(prev => prev - 1)}
            >
                Decrementar
            </button>
            {/* Botón para reiniciar el contador a 0 */}
            <button
            onClick={() => setContador(0)}
            >
                Limpiar
            </button>
        </div>
    )
}

export default Controles
