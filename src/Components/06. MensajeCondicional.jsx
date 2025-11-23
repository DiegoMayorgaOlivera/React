import React, {useState} from 'react'


const MensajeCondicional = () => {

    // Estado para el mensaje   
    const [mensaje, setMensaje] = useState("")

    return (
        <div>

            {/* Input para escribir el mensaje */}
            <input 
                type="text" 
                placeholder='Escriba su mensaje'
                value={mensaje}
                onChange={(e)=>setMensaje(e.target.value)}
            />

            {/* Mensaje condicional
            Si mensaje tiene contenido, mostrar el mensaje */}
            {mensaje ? <p>Tú mensaje es: {mensaje}</p> : <p>No hay mensaje</p>}
            {mensaje && <button onClick={()=>{alert(`Mensaje Enviado. Mensaje: ${mensaje}`)}}>Enviar</button>}
        </div>
    )
}

export default MensajeCondicional
