import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Home</h1> <br />
      <br />
      <Link to="/sobre">Sobre</Link> <br />
      <Link to="/contato">Contato</Link> <br /> <br />
      <hr /> <br />
      <Link to="/produto/123">Acessar Produto 123</Link> <br />
      <Link to="/produto/124">Acessar Produto 124</Link>
    </div>
  );
}

export default Home;
