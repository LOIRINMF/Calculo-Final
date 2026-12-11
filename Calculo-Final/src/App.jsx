
import './App.css'

import useFechamento from './hooks/useFechamento'

import Entregadores from './components/Entregadores'
import Dinheiro from './components/Dinheiro'
import Pix from './components/Pix'
import Credito from './components/Credito'
import Debito from './components/Debito'
import Resumo from './components/Resumo'

function converterNumero(valor) {
  if (valor === '' || valor === null || valor === undefined) {
    return 0
  }

  let numero = String(valor).trim()

  if (numero.includes(',')) {
    numero = numero.replace(/\./g, '').replace(',', '.')
  }

  const resultado = Number(numero)

  return Number.isFinite(resultado) ? resultado : 0
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}

function App() {
  const {
    dados,
    atualizar,
    adicionarEntrega,
    editarEntrega,
    removerEntrega,
    adicionarDinheiro,
    editarDinheiro,
    removerDinheiro,
    novoFechamento
  } = useFechamento()

  const totalTaxas = dados.entregas.reduce(
    (soma, entrega) => soma + converterNumero(entrega.taxa),
    0
  )
  const totalDinheiro = dados.valoresDinheiro.reduce(
    (soma, item) => soma + converterNumero(item.valor),
    0
  )

  function limparFechamento() {
    const confirmar = window.confirm(
      'Tem certeza que deseja iniciar um novo fechamento? Todos os valores atuais serão apagados.'
    )

    if (confirmar) {
      novoFechamento()
    }
  }

  return (
    <main className="container">

      <header className="cabecalho">
        <div>
          <h1>Fechamento de Caixa</h1>
          <p>Controle financeiro da pizzaria</p>
        </div>

        <button
          className="botao-limpar"
          onClick={limparFechamento}
        >
          Novo fechamento
        </button>
      </header>

      <div className="grade">

        <Entregadores
          entregas={dados.entregas}
          gasolinaPaga={dados.gasolinaPaga}
          atualizar={atualizar}
          adicionarEntrega={adicionarEntrega}
          editarEntrega={editarEntrega}
          removerEntrega={removerEntrega}
          formatarMoeda={formatarMoeda}
          totalTaxas={totalTaxas}
        />

        <Dinheiro
          valores={dados.valoresDinheiro}
          adicionarDinheiro={adicionarDinheiro}
          editarDinheiro={editarDinheiro}
          removerDinheiro={removerDinheiro}
          formatarMoeda={formatarMoeda}
          converterNumero={converterNumero}
        />

        <Pix
          geral={dados.pixGeral}
          maquineta={dados.pixMaquineta}
          atualizar={atualizar}
          formatarMoeda={formatarMoeda}
          converterNumero={converterNumero}
        />

        <Credito
          geral={dados.creditoGeral}
          maquineta={dados.creditoMaquineta}
          atualizar={atualizar}
          formatarMoeda={formatarMoeda}
          converterNumero={converterNumero}
        />

        <Debito
          geral={dados.debitoGeral}
          maquineta={dados.debitoMaquineta}
          atualizar={atualizar}
          formatarMoeda={formatarMoeda}
          converterNumero={converterNumero}
        />

        <Resumo
          dinheiro={totalDinheiro}
          pix={converterNumero(dados.pixGeral)}
          pixMaquineta={converterNumero(dados.pixMaquineta)}
          credito={converterNumero(dados.creditoGeral)}
          creditoMaquineta={converterNumero(dados.creditoMaquineta)}
          debito={converterNumero(dados.debitoGeral)}
          debitoMaquineta={converterNumero(dados.debitoMaquineta)}
          totalTaxas={totalTaxas}
          gasolinaPaga={dados.gasolinaPaga}
          formatarMoeda={formatarMoeda}
        />
      </div>

      <footer>
        <p>Fechamento de Caixa • Dados salvos neste navegador</p>
      </footer>

    </main>
  )
}

export default App
