
import './App.css'
import logo from './assets/logo1.png'
import Header from './components/Header'

function App() {
  return (
    <div className="app-container">

      {/* Cabeçalho */}
      <Header />

      {/* Estrutura principal */}
      <div className="main-layout">

        {/* Menu lateral */}
        <aside className="sidebar">
          <h2>Áreas operacionais</h2>

          <nav>
            <button className="nav-item active">Visão geral</button>
            <button className="nav-item">CAC</button>
            <button className="nav-item">ETA / ECA1</button>
            <button className="nav-item">ECA2 / ETE Ecas</button>
            <button className="nav-item">ECA3</button>
          </nav>
        </aside>

        {/* Conteúdo central */}
        <main className="dashboard">

          <div className="page-heading">
            <div>
              <h2>Painel Operacional</h2>
              <p>Acompanhamento das áreas da estação</p>
            </div>
          </div>

          {/* Indicadores */}
          <section className="indicators">

            <div className="indicator-card">
              <span>Equipamentos</span>
              <strong>41</strong>
              <small>Total cadastrado</small>
            </div>

            <div className="indicator-card">
              <span>Operacionais</span>
              <strong>34</strong>
              <small>Exemplo ilustrativo</small>
            </div>

            <div className="indicator-card">
              <span>Em atenção</span>
              <strong>7</strong>
              <small>Exemplo ilustrativo</small>
            </div>

          </section>

          {/* Alertas */}
          <section className="alerts-section">
            <h2>Alertas prioritários</h2>

            <div className="alert-card">
              <strong>⚠ Bomba Auxiliar</strong>
              <p>Temperatura elevada no mancal.</p>
              <span>Prioridade: Alta</span>
            </div>
          </section>

        </main>
      </div>
    </div>
  )
}

export default App
