import { useState, useMemo } from 'react'
import './App.css'
import Card from './components/card'

import { CiSearch } from 'react-icons/ci'


function App() {
  const [busca, setBusca] = useState("")

  const produtos = [
    { id: 1, nome: "Pink Limonade", preco: 30.00, categoria: "Bebida refrescante", descricao: "Doce e refrecante.", imagem: "./src/img/pinkLimo.jfif" },
    { id: 2, nome: "Marguerita", preco: 50.89, categoria: "Drink", descricao: "Tequila, orange liqueur, and lime juice. It is traditionally served in a glass with a salt-crusted rim..", imagem: "./src/img/margue.jfif" },
    { id: 3, nome: "NY", preco: 45.90, categoria: "Drink", descricao: "Classic cocktail that is a Whiskey Sour with a layer of dry red wine on top.", imagem: "./src/img/ny.jfif" },
    { id: 4, nome: "Water", preco: 7.50, categoria: "Bebida refrescante", descricao: "Natural with gas.", imagem: "./src/img/water.jfif" },
    { id: 5, nome: "Saquê", preco: 69.00, categoria: "Drink", descricao: "Japanese.", imagem: "./src/img/saque.jfif" },
    { id: 6, nome: "Makgeolli ", preco: 60.90, categoria: "Drink", descricao: "Corean.", imagem: "./src/img/margue.jfif" },
  ];

  const produFiltrados = useMemo(() => {
    return produtos.filter((p) => p.nome.toLocaleLowerCase().includes(busca.toLocaleLowerCase()));
  }, [busca, produtos])

  console.log(produFiltrados)

  return (
    <section className='products'>
      <div className="search_bar">
        <input type="text" name='busca' id='busca' value={busca} onChange={(e) => setBusca(e.target.value)} />
        <CiSearch />
      </div>
      <div className='grid' >
        {produFiltrados.length > 0 ? (
          produFiltrados.map((p) => <Card key={p.id} produto={p} />)
        ) : (
          <p>Nenhum produto encontrado</p>
        )}
      </div>
    </section>
  )
}

export default App
