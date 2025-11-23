import { useState } from 'react'


// Componente Contador que recibe el valor del contador como prop

const Contador = ({contador}) => {  

        return (
            // Retorna un div que muestra el número de clics que el usuario ha hecho
        <div>
            <p>Has hecho un click {contador} veces</p>
            
        </div>
        )
}


export default Contador
