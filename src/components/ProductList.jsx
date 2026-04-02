import { useDispatch } from 'react-redux'
import { addItem } from '../store/CartSlice'

const data = [
  {id:1,name:'Aloe Vera',price:10},
  {id:2,name:'Rose',price:20},
  {id:3,name:'Tulip',price:15}
]

export default function ProductList(){
  const dispatch = useDispatch()
  return (
    <div className="container grid">
      {data.map(p=>(
        <div className="card" key={p.id}>
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <button onClick={()=>dispatch(addItem(p))}>Add</button>
        </div>
      ))}
    </div>
  )
}