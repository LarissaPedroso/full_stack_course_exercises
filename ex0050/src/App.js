import { useState } from "react";
import Dados from "./components/Dados";
import Nomes from "./components/Nomes";

function App() {
  const [student, setStudent] = useState("Lari"); //student é o nome do useState e setStudent nome da funcao que irei utilizar para trocar o valor do useState

  function handleChangeName(name) {
    setStudent(name);
  }

  return (
    <div>
      <h1>Componente App</h1>
      <br />
      <h4>Olá {student}</h4>
      <button onClick={() => handleChangeName("Lucas")}>Mudar nome</button>
      <Nomes aluno="Larissa" />
      <Dados idade={25} estadoCivil="solteira" />
    </div>
  );
}
// componente d alinha 1 a 7 é um componente
//idade=""isso sao propriedades
export default App;
