import { useState } from 'react';
import './app.css';

function App() {
  
  var nome = "Nome"
  const [name, setName] = useState("Nome aqui");

  function primeiroNome(event){
    
    nome = event.target.value
    setName(event.target.value)
  }

  const [sobrenome, setSobrenome] = useState("Nome aqui");

  function mudarSobrenome(event){
    setSobrenome(event.target.value)
  }



  return (
    <>
      <p>Informe seu Nome  </p>
        <input onChange={primeiroNome}/>
          <p>Seu primeiro Nome : {name}</p>

      <p>Informe seu sobrenome</p>
        <input onChange={mudarSobrenome} />
          <p>Seu sobrenome : {sobrenome}</p>
    </>
  )
}
export default App