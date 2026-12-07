
import './Sidebar.css'

function Sidebar({ selectedArea, setSelectedArea }) {

  const areas = [
    'Visão geral',
    'CAC',
    'ETA / ECA1',
    'ECA2 / ETE Ecas',
    'ECA3'
  ]

  return (
    <aside className="sidebar">

      <nav>
        {areas.map((area) => (
          <button
            key={area}
            className={`nav-item ${selectedArea === area ? 'active' : ''}`}
            onClick={() => setSelectedArea(area)}
          >
            {area}
          </button>
        ))}
      </nav>

    </aside>
  )
}

export default Sidebar
