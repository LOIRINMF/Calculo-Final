
function Dinheiro({ valor, atualizar, formatarMoeda, converterNumero }) {
  return (
    <section className="painel">
      <div className="titulo-secao">
        <div>
          <h2>Dinheiro</h2>
          <p>Total das vendas em dinheiro</p>
        </div>
        <span className="icone">💵</span>
      </div>

      <label>Total informado pelo sistema</label>

      <input
        className="campo-valor"
        type="text"
        inputMode="decimal"
        placeholder="0,00"
        value={valor}
        onChange={e => atualizar('dinheiro', e.target.value)}
      />

      <div className="total-linha destaque">
        <span>Total em dinheiro</span>
        <strong>{formatarMoeda(converterNumero(valor))}</strong>
      </div>
    </section>
  )
}

export default Dinheiro
