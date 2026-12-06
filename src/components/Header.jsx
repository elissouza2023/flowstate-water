import './Header.css'
import logo from '../assets/logo1.png'

function Header() {
  return (
    <header className="header">

      <div className="brand">
        <img
          src={logo}
          alt="Logo FlowState Water"
          className="brand-logo"
        />

        <div>
          <h1>FlowState Water</h1>
          <p>Gestão Operacional de Águas</p>
        </div>
      </div>

      <div className="user-info">
        <span>Operador Líder</span>
        <span className="user-avatar">OL</span>
      </div>

    </header>
  )
}

export default Header
