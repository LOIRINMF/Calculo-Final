
import { useEffect, useState } from 'react'

const CHAVE = 'fechamento-pizzaria'

const estadoInicial = {
  entregas: [],
  gasolinaPaga: false,
  dinheiro: '',
  pixGeral: '',
  pixMaquineta: '',
  creditoGeral: '',
  creditoMaquineta: ''
}

export default function useFechamento() {
  const [dados, setDados] = useState(() => {
    try {
      const salvo = localStorage.getItem(CHAVE)
      return salvo ? { ...estadoInicial, ...JSON.parse(salvo) } : estadoInicial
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
    setDados(anterior => ({
      ...anterior,
      entregas: [
        ...anterior.entregas,
        {
          id: crypto.randomUUID(),
          pedido: '',
          taxa: ''
        }
      ]
    }))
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
