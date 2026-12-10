
import { useEffect, useState } from 'react'

const CHAVE = 'fechamento-pizzaria'

const estadoInicial = {
  entregas: [],
  gasolinaPaga: false,
  dinheiro: '',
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

      return {
        ...estadoInicial,
        ...dadosSalvos,
        entregas: entregasAtualizadas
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

      const novaEntrega = {
        id: crypto.randomUUID(),
        numero: proximoNumero,
        pedido: '',
        taxa: ''
      }

      return {
        ...anterior,
        entregas: [...anterior.entregas, novaEntrega].sort(
          (a, b) => a.numero - b.numero
        )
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

  function novoFechamento() {
    setDados(estadoInicial)
  }

  return {
    dados,
    atualizar,
    adicionarEntrega,
    editarEntrega,
    removerEntrega,
    novoFechamento
  }
}
