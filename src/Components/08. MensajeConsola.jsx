import React, {useEffect} from 'react'

// Componente que muestra un mensaje en la consola cuando se renderiza
const MensajeConsola = () => {

    // useEffect para ejecutar el código al renderizar el componente
    useEffect(() => {
        console.log("El componente se ha renderizado");
    }, []);

    return (
        <div>
            Mira la consola para ver el mensaje
        </div>
    )
}

export default MensajeConsola
