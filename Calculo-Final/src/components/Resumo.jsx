
function Resumo({
  dinheiro,
  pix,
  pixMaquineta,
  credito,
  creditoMaquineta,
  debito,
  debitoMaquineta,
  totalTaxas,
  gasolinaPaga,
  formatarMoeda
}) {
  const diferencaPix = pix - pixMaquineta
  const diferencaCredito = credito - creditoMaquineta
  const diferencaDebito = debito - debitoMaquineta

  const totalVendas = dinheiro + pix + credito + debito

  const totalMaquineta =
    pixMaquineta + creditoMaquineta + debitoMaquineta

  const totalRestante =
    dinheiro + diferencaPix + diferencaCredito + diferencaDebito

  const totalEntregador =
    totalTaxas + (gasolinaPaga ? 0 : 10)

  return (
    <section className="painel resumo">
      <div className="titulo-secao">
        <div>
          <h2>Resumo do fechamento</h2>
          <p>Conferência geral das vendas</p>
        </div>
        <span className="icone">📊</span>
      </div>

      <div className="resumo-colunas">

        <div className="resumo-coluna">
          <h3>Valores gerais</h3>

          <div className="resumo-item">
            <span>Dinheiro</span>
            <strong>{formatarMoeda(dinheiro)}</strong>
          </div>

          <div className="resumo-item">
            <span>Pix</span>
            <strong>{formatarMoeda(pix)}</strong>
          </div>

          <div className="resumo-item">
            <span>Crédito</span>
            <strong>{formatarMoeda(credito)}</strong>
          </div>

          <div className="resumo-item">
            <span>Débito</span>
            <strong>{formatarMoeda(debito)}</strong>
          </div>

          <div className="total-linha destaque">
            <span>Total geral</span>
            <strong>{formatarMoeda(totalVendas)}</strong>
          </div>
        </div>

        <div className="resumo-coluna">
          <h3>Fora da maquineta</h3>

          <div className="resumo-item">
            <span>Dinheiro</span>
            <strong>{formatarMoeda(dinheiro)}</strong>
          </div>

          <div className="resumo-item">
            <span>Pix</span>
            <strong>{formatarMoeda(diferencaPix)}</strong>
          </div>

          <div className="resumo-item">
            <span>Crédito</span>
            <strong>{formatarMoeda(diferencaCredito)}</strong>
          </div>

          <div className="resumo-item">
            <span>Débito</span>
            <strong>{formatarMoeda(diferencaDebito)}</strong>
          </div>

          <div className="total-linha destaque">
            <span>Total restante</span>
            <strong>{formatarMoeda(totalRestante)}</strong>
          </div>
        </div>

      </div>

      <div className="resumo-final">
        <h3>Valores na maquineta</h3>

        <div className="resumo-item">
          <span>Pix</span>
          <strong>{formatarMoeda(pixMaquineta)}</strong>
        </div>

        <div className="resumo-item">
          <span>Crédito</span>
          <strong>{formatarMoeda(creditoMaquineta)}</strong>
        </div>

        <div className="resumo-item">
          <span>Débito</span>
          <strong>{formatarMoeda(debitoMaquineta)}</strong>
        </div>

        <div className="total-linha destaque">
          <span>Total na maquineta</span>
          <strong>{formatarMoeda(totalMaquineta)}</strong>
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
          <span>Total do entregador</span>
          <strong>{formatarMoeda(totalEntregador)}</strong>
        </div>
      </div>

    </section>
  )
}

export default Resumo
