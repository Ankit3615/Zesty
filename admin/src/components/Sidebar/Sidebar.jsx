import { NavLink } from 'react-router-dom'
import './Sidebar.css'
import addIcon from '../../assets/add_icon.png'
import orderIcon from '../../assets/order_icon.png'

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebar-options">

        <NavLink to="/add" className="sidebar-option">
          <img src={addIcon} alt="add" />
          <p>Add Items</p>
        </NavLink>

        <NavLink to="/list" className="sidebar-option">
          <img src={orderIcon} alt="list" />
          <p>List Items</p>
        </NavLink>

        <NavLink to="/orders" className="sidebar-option">
          <img src={orderIcon} alt="orders" />
          <p>Orders</p>
        </NavLink>

      </div>
    </div>
  )
}

export default Sidebar
