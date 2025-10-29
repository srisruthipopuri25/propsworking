export default function Child4({ number, address }) {
  function teams() {
    address("Pranav");
  }
  return (
    <>
      <div>Text me {number}</div>
      <button onClick={teams}>Click here</button>
    </>
  );
}
