import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Navbar(){
  const count = useSelector(s=>s.cart.items.reduce((a,b)=>a+b.quantity,0))
  return (
    <div className="navbar">
      <div>🌿 Nursery</div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/cart">Cart({count})</Link>
      </div>
    </div>
  )
}