
function Debito({
  geral,
  maquineta,
  atualizar,
  formatarMoeda,
  converterNumero
}) {
  const diferenca =
    converterNumero(geral) - converterNumero(maquineta)

  return (
    <section className="painel">
      <div className="titulo-secao">
        <div>
          <h2>Débito</h2>
          <p>Conferência das vendas no débito</p>
        </div>
        <span className="icone">💳</span>
      </div>

      <label>Geral do débito (sistema)</label>
      <input
        className="campo-valor"
        type="text"
        inputMode="decimal"
        placeholder="0,00"
        value={geral}
        onChange={e => atualizar('debitoGeral', e.target.value)}
      />

      <label>Débito na maquineta</label>
      <input
        className="campo-valor"
        type="text"
        inputMode="decimal"
        placeholder="0,00"
        value={maquineta}
        onChange={e => atualizar('debitoMaquineta', e.target.value)}
      />

      <div className="total-linha destaque">
        <span>Débito fora da maquineta</span>
        <strong>{formatarMoeda(diferenca)}</strong>
      </div>
    </section>
  )
}

export default Debito
