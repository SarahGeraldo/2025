import { CiSearch, CiTrash } from 'react-icons/ci'
import { GoPencil } from 'react-icons/go'

import { WiRain } from "react-icons/wi";
import { WiThunderstorm } from "react-icons/wi";

export default function Card({ produto }) {

  return (
    <div className='card'>
      <div className='but'>
        <button className='delete'>
          <WiRain />
        </button>
        <button className='edit'>
          <WiThunderstorm />
        </button>
      </div>

      <img src={produto.imagem} alt={produto.nome} />
      <h3>{produto.nome}</h3>
      <p className='desc'>{produto.descricao}</p>
      <p className='prec'>$ {produto.preco.toFixed(2)}</p>
    </div>
  )
}
