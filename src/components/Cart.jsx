import { useSelector, useDispatch } from 'react-redux'
import { removeItem } from '../store/CartSlice'

export default function Cart(){
  const items = useSelector(s=>s.cart.items)
  const dispatch = useDispatch()

  return (
    <div className="container">
      {items.length===0 && <p>Cart empty</p>}
      {items.map(i=>(
        <div key={i.id}>
          {i.name} x {i.quantity}
          <button onClick={()=>dispatch(removeItem(i.id))}>Remove</button>
        </div>
      ))}
    </div>
  )
}