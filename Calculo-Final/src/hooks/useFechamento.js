
import { useEffect, useState } from 'react'

const CHAVE = 'fechamento-pizzaria'

const estadoInicial = {
  entregas: [],
  valoresDinheiro: [],
  dinheiro: '',
  gasolinaPaga: false,
  pixGeral: '',
  pixMaquineta: '',
  creditoGeral: '',
  creditoMaquineta: '',
  debitoGeral: '',
  debitoMaquineta: ''
}

export default function useFechamento() {
  const [dados, setDados] = useState(() => {
    try {
      const salvo = localStorage.getItem(CHAVE)

      if (!salvo) return estadoInicial

      const dadosSalvos = JSON.parse(salvo)

      const entregasAtualizadas = (dadosSalvos.entregas || []).map(
        (entrega, index) => ({
          ...entrega,
          numero: entrega.numero ?? index + 1
        })
      )

      // Preserva o valor antigo de dinheiro, caso exista.
      let valoresDinheiro = dadosSalvos.valoresDinheiro || []

      if (valoresDinheiro.length === 0 && dadosSalvos.dinheiro) {
        valoresDinheiro = [{
          id: crypto.randomUUID(),
          numero: 1,
          valor: dadosSalvos.dinheiro
        }]
      }

      return {
        ...estadoInicial,
        ...dadosSalvos,
        entregas: entregasAtualizadas,
        valoresDinheiro,
        dinheiro: ''
      }
    } catch {
      return estadoInicial
    }
  })

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(dados))
  }, [dados])

  function atualizar(campo, valor) {
    setDados(anterior => ({
      ...anterior,
      [campo]: valor
    }))
  }

  function adicionarEntrega() {
    setDados(anterior => {
      const numerosUsados = anterior.entregas.map(
        entrega => entrega.numero
      )

      let proximoNumero = 1

      while (numerosUsados.includes(proximoNumero)) {
        proximoNumero++
      }

      return {
        ...anterior,
        entregas: [
          ...anterior.entregas,
          {
            id: crypto.randomUUID(),
            numero: proximoNumero,
            pedido: '',
            taxa: ''
          }
        ].sort((a, b) => a.numero - b.numero)
      }
    })
  }

  function editarEntrega(id, campo, valor) {
    setDados(anterior => ({
      ...anterior,
      entregas: anterior.entregas.map(entrega =>
        entrega.id === id
          ? { ...entrega, [campo]: valor }
          : entrega
      )
    }))
  }

  function removerEntrega(id) {
    setDados(anterior => ({
      ...anterior,
      entregas: anterior.entregas.filter(
        entrega => entrega.id !== id
      )
    }))
  }

  // LANÇAMENTOS EM DINHEIRO

  function adicionarDinheiro() {
    setDados(anterior => {
      const numerosUsados = anterior.valoresDinheiro.map(
        item => item.numero
      )

      let proximoNumero = 1

      while (numerosUsados.includes(proximoNumero)) {
        proximoNumero++
      }

      return {
        ...anterior,
        valoresDinheiro: [
          ...anterior.valoresDinheiro,
          {
            id: crypto.randomUUID(),
            numero: proximoNumero,
            valor: ''
          }
        ].sort((a, b) => a.numero - b.numero)
      }
    })
  }

  function editarDinheiro(id, valor) {
    setDados(anterior => ({
      ...anterior,
      valoresDinheiro: anterior.valoresDinheiro.map(item =>
        item.id === id
          ? { ...item, valor }
          : item
      )
    }))
  }

  function removerDinheiro(id) {
    setDados(anterior => ({
      ...anterior,
      valoresDinheiro: anterior.valoresDinheiro.filter(
        item => item.id !== id
      )
    }))
  }

  function novoFechamento() {
    setDados(estadoInicial)
  }

  return {
    dados,
    atualizar,
    adicionarEntrega,
    editarEntrega,
    removerEntrega,
    adicionarDinheiro,
    editarDinheiro,
    removerDinheiro,
    novoFechamento
  }
}
