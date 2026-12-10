
function Entregadores({
  entregas,
  gasolinaPaga,
  atualizar,
  adicionarEntrega,
  editarEntrega,
  removerEntrega,
  formatarMoeda,
  totalTaxas
}) {
  return (
    <section className="painel">
      <div className="titulo-secao">
        <div>
          <h2>Entregadores</h2>
          <p>Controle das taxas de entrega</p>
        </div>
        <span className="icone">🛵</span>
      </div>

      <button
        className="botao-adicionar"
        onClick={adicionarEntrega}
      >
        + Adicionar entrega
      </button>

      <div className="tabela-container">
        <table>
          <thead>
            <tr>
              <th>Nº</th>
              <th>Pedido</th>
              <th>Taxa (R$)</th>
              <th>Ação</th>
            </tr>
          </thead>

          <tbody>
            {entregas.map(entrega => (
              <tr key={entrega.id}>
                <td>{entrega.numero}</td>
                <td>
                  <input
                    type="text"
                    placeholder="Nº do pedido"
                    value={entrega.pedido}
                    onChange={e =>
                      editarEntrega(
                        entrega.id,
                        'pedido',
                        e.target.value
                      )
                    }
                  />
                </td>

                <td>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0,00"
                    value={entrega.taxa}
                    onChange={e =>
                      editarEntrega(
                        entrega.id,
                        'taxa',
                        e.target.value
                      )
                    }
                  />
                </td>

                <td>
                  <button
                    className="botao-excluir"
                    onClick={() => removerEntrega(entrega.id)}
                    title="Excluir entrega"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}

            {entregas.length === 0 && (
              <tr>
                <td colSpan="4" className="vazio">
                  Nenhuma entrega adicionada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="total-linha">
        <span>Total das taxas</span>
        <strong>{formatarMoeda(totalTaxas)}</strong>
      </div>

      <label className="checkbox-gasolina">
        <input
          type="checkbox"
          checked={gasolinaPaga}
          onChange={e =>
            atualizar('gasolinaPaga', e.target.checked)
          }
        />
        Gasolina de R$ 10,00 já foi paga?
      </label>

      <div className="total-linha destaque">
        <span>Valor a pagar ao entregador</span>
        <strong>
          {formatarMoeda(totalTaxas + (gasolinaPaga ? 0 : 10))}
        </strong>
      </div>
    </section>
  )
}

export default Entregadores
