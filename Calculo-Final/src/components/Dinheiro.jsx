
function Dinheiro({
  valores,
  adicionarDinheiro,
  editarDinheiro,
  removerDinheiro,
  formatarMoeda,
  converterNumero
}) {
  const totalDinheiro = valores.reduce(
    (soma, item) => soma + converterNumero(item.valor),
    0
  )

  return (
    <section className="painel">
      <div className="titulo-secao">
        <div>
          <h2>Dinheiro</h2>
          <p>Lançamentos das vendas em dinheiro</p>
        </div>
        <span className="icone">💵</span>
      </div>

      <button
        className="botao-adicionar"
        onClick={adicionarDinheiro}
      >
        + Adicionar valor
      </button>

      <div className="tabela-container">
        <table>
          <thead>
            <tr>
              <th>Nº</th>
              <th>Valor (R$)</th>
              <th>Ação</th>
            </tr>
          </thead>

          <tbody>
            {valores.map(item => (
              <tr key={item.id}>
                <td>{item.numero}</td>

                <td>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0,00"
                    value={item.valor}
                    onChange={e =>
                      editarDinheiro(item.id, e.target.value)
                    }
                  />
                </td>

                <td>
                  <button
                    className="botao-excluir"
                    onClick={() => removerDinheiro(item.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}

            {valores.length === 0 && (
              <tr>
                <td colSpan="3" className="vazio">
                  Nenhum valor adicionado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="total-linha destaque">
        <span>Total em dinheiro</span>
        <strong>{formatarMoeda(totalDinheiro)}</strong>
      </div>
    </section>
  )
}

export default Dinheiro
