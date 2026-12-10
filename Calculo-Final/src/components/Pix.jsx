
function Pix({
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
          <h2>Pix</h2>
          <p>Conferência das vendas no Pix</p>
        </div>
        <span className="icone">📱</span>
      </div>

      <label>Geral do Pix (sistema)</label>
      <input
        className="campo-valor"
        type="text"
        inputMode="decimal"
        placeholder="0,00"
        value={geral}
        onChange={e => atualizar('pixGeral', e.target.value)}
      />

      <label>Pix na maquineta</label>
      <input
        className="campo-valor"
        type="text"
        inputMode="decimal"
        placeholder="0,00"
        value={maquineta}
        onChange={e => atualizar('pixMaquineta', e.target.value)}
      />

      <div className="total-linha destaque">
        <span>Pix fora da maquineta</span>
        <strong>{formatarMoeda(diferenca)}</strong>
      </div>
    </section>
  )
}

export default Pix
