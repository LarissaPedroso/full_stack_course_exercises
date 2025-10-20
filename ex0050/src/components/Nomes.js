function Nomes(props) {
  return (
    <span>
      {props.aluno} <Boas />
    </span>
  );
}
export default Nomes;

function Boas() {
  return <span>Seja bem vindo!</span>;
}
