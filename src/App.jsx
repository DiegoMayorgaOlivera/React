import { useState } from 'react';
import Contador from './Components/02. Contador.jsx'
import Controles from './Components/03. Controles.jsx'
import Formulario from './Components/05. Formulario.jsx';
import ImputText from './Components/04. ImputText.jsx';
import Props from './Components/01. Props.jsx'
import React from 'react';
import MensajeCondicional from './Components/06. MensajeCondicional.jsx';
import Sesion from './Components/07. Sesion.jsx';
import MensajeConsola from './Components/08. MensajeConsola.jsx';
import ContadorEfect from './Components/09. ContadorEfect.jsx';
import ConsumoApi from './Components/10. ConsumoApi.jsx';
// Después de hacer las importaciones necesarias

function App() {
  
  // Estado para el contador

  const [contador, setContador] = React.useState(0);

  // Datos para pasar como props
  const nombre = "Diego"
  const apellido = "Mayorga Olivera"

  // Retorno del componente principal
  return (
    <>
      <Props nombre = {nombre} apellido={apellido}/>
      <hr />
      <Contador contador= {contador}/>
      <Controles setContador={setContador}/>
      <hr />
      <ImputText/>
      <hr />
      <Formulario/>
      <hr />
      <MensajeCondicional/>
      <hr />
      <Sesion/>
      <hr />
      <MensajeConsola/>
      <hr />
      <ContadorEfect contador= {contador}/>
      <hr />
      <ConsumoApi/>
    </>
  )
}

export default App
