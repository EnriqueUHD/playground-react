import { useState } from "react"

function Contador() {
  const [valor, setValor] = useState<number>(0);
  return (
    <div>
      <h2>Componente contador</h2>
      <p>O valor inicial do contador é: {valor}</p>
      <button onClick={() => setValor(valor + 1)}>Incrementar</button>
      <button onClick={() => setValor(valor - 1)}>Decrementar</button>
      <button onClick={() => setValor(0)}>Reset</button>
    </div>
  )
}

export default Contador