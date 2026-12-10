
function Credito({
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
          <h2>Crédito</h2>
          <p>Conferência das vendas no crédito</p>
        </div>
        <span className="icone">💳</span>
      </div>

      <label>Geral do crédito (sistema)</label>
      <input
        className="campo-valor"
        type="text"
        inputMode="decimal"
        placeholder="0,00"
        value={geral}
        onChange={e => atualizar('creditoGeral', e.target.value)}
      />

      <label>Crédito na maquineta</label>
      <input
        className="campo-valor"
        type="text"
        inputMode="decimal"
        placeholder="0,00"
        value={maquineta}
        onChange={e => atualizar('creditoMaquineta', e.target.value)}
      />

      <div className="total-linha destaque">
        <span>Crédito fora da maquineta</span>
        <strong>{formatarMoeda(diferenca)}</strong>
      </div>
    </section>
  )
}

export default Credito
