
function Resumo({
  dinheiro,
  pix,
  pixMaquineta,
  credito,
  creditoMaquineta,
  totalTaxas,
  gasolinaPaga,
  formatarMoeda
}) {
  const totalVendas = dinheiro + pix + credito

  const totalEntregador =
    totalTaxas + (gasolinaPaga ? 0 : 10)

  return (
    <section className="painel resumo">
      <div className="titulo-secao">
        <div>
          <h2>Resumo do fechamento</h2>
          <p>Valores calculados automaticamente</p>
        </div>
        <span className="icone">📊</span>
      </div>

      <div className="resumo-item">
        <span>Dinheiro</span>
        <strong>{formatarMoeda(dinheiro)}</strong>
      </div>

      <div className="resumo-item">
        <span>Pix (geral)</span>
        <strong>{formatarMoeda(pix)}</strong>
      </div>

      <div className="resumo-item">
        <span>Pix na maquineta</span>
        <strong>{formatarMoeda(pixMaquineta)}</strong>
      </div>

      <div className="resumo-item">
        <span>Crédito (geral)</span>
        <strong>{formatarMoeda(credito)}</strong>
      </div>

      <div className="resumo-item">
        <span>Crédito na maquineta</span>
        <strong>{formatarMoeda(creditoMaquineta)}</strong>
      </div>

      <div className="resumo-item">
        <span>Taxas de entrega</span>
        <strong>{formatarMoeda(totalTaxas)}</strong>
      </div>

      <div className="resumo-item">
        <span>Gasolina a pagar</span>
        <strong>{formatarMoeda(gasolinaPaga ? 0 : 10)}</strong>
      </div>

      <div className="total-linha destaque">
        <span>Total de vendas</span>
        <strong>{formatarMoeda(totalVendas)}</strong>
      </div>

      <div className="total-linha destaque">
        <span>Total do entregador</span>
        <strong>{formatarMoeda(totalEntregador)}</strong>
      </div>

    </section>
  )
}

export default Resumo
