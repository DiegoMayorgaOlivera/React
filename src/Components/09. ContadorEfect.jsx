import React, {useState, useEffect} from 'react'

// Componente que utiliza useEffect para mostrar el valor del contador en la consola cada vez que cambia
const ContadorEfect = () => {

    // Estado para el contador
    const [contador, setContador] = useState(0);

    // useEffect que se ejecuta cada vez que el contador cambia
    useEffect(() => {
        console.log(`El contador es: ${contador}`);
    }, [contador]);

    return (
        <div>
            <p>Has hecho un click {contador} veces</p>
            <button onClick={() => setContador(contador + 2)}>
                Haz click aquí
            </button>
        </div>
    )
}

export default ContadorEfect
