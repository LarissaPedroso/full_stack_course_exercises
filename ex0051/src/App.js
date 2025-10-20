import { useState } from "react";

function App() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState(0);
  const [email, setEmail] = useState("");

  const [user, setUser] = useState({}); //esse useState é um objeto, poderiamos ter um array useState([])

  function handleRegister(event) {
    event.preventDefault();
    alert("Usuário Registrado com sucesso");
    setUser({
      name: nome,
      age: idade,
      emailAdress: email,
    });
  }
  return (
    <div>
      <h1>Cadastrando Usuário</h1>

      <form onSubmit={handleRegister}>
        <label>Nome:</label>
        <br />
        <input
          placeholder="Digite seu nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />
        <br />
        <label>Idade:</label>
        <br />
        <input
          placeholder="Digite sua idade"
          value={idade}
          onChange={(event) => setIdade(event.target.value)}
        />
        <br />
        <label>Email:</label>
        <br />
        <input
          placeholder="Digite seu email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <br />
        <br />
        <button type="submit">Registrar-se</button>
      </form>

      <br />
      <br />

      <div>
        <span>Bem vindo: {user.name}</span>
        <br />
        <span>Idade: {user.age}</span>
        <br />
        <span>Email: {user.emailAdress}</span>
        <br />
      </div>
    </div>
  );
}

export default App;
