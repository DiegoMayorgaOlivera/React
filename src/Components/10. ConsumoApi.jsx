import React, {use, useEffect, useState} from 'react'

// Componente para consumir una API y mostrar los datos obtenidos
const ConsumoApi = () => {

    // Estado para almacenar los datos de la API
    const [data, setData] = useState(null);

    // Función para obtener los datos de la API
    const getData = async () => {

        // Realizamos la petición a la API
        try {
            const response = await fetch('https://api.sampleapis.com/beers/ale');     
            const json = await response.json();
            setData(json);
        } catch (error) {
            setData(error.menssage);
        }
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <pre>
            {JSON.stringify(data, null, 2)}
        </pre>
    )
}

export default ConsumoApi
