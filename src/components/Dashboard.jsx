
import './Dashboard.css'

function Dashboard({ selectedArea }) {

  const titles = {
    'Visão geral': 'Planta Águas Cruas',
    'CAC': 'Painel Geral da CAC',
    'ETA / ECA1': 'Painel Geral da ETA / ECA1',
    'ECA2 / ETE Ecas': 'Painel Geral da ECA2 / ETE Ecas',
    'ECA3': 'Painel Geral da ECA3'
  }

  // Dados fictícios para testar os indicadores
  const indicators = {
    'Visão geral': {
      total: 41,
      operational: 34,
      attention: 7
    },
    'CAC': {
      total: 10,
      operational: 8,
      attention: 2
    },
    'ETA / ECA1': {
      total: 12,
      operational: 10,
      attention: 2
    },
    'ECA2 / ETE Ecas': {
      total: 11,
      operational: 9,
      attention: 2
    },
    'ECA3': {
      total: 8,
      operational: 7,
      attention: 1
    }
  }

  // Alertas fictícios para demonstração
  const alerts = [
    {
      id: 1,
      equipment: 'Bomba Auxiliar',
      description: 'Temperatura elevada no mancal.',
      priority: 'Alta',
      area: 'CAC'
    },
    {
      id: 2,
      equipment: 'Sensor de Nível',
      description: 'Leitura fora da faixa esperada.',
      priority: 'Crítica',
      area: 'ETA / ECA1'
    },
    {
      id: 3,
      equipment: 'Válvula de Controle',
      description: 'Necessita de verificação operacional.',
      priority: 'Média',
      area: 'ECA2 / ETE Ecas'
    },
    {
      id: 4,
      equipment: 'Bomba Dosadora',
      description: 'Verificar condição de funcionamento.',
      priority: 'Alta',
      area: 'ECA3'
    }
  ]

  const currentIndicators = indicators[selectedArea]

  const filteredAlerts = selectedArea === 'Visão geral'
    ? alerts
    : alerts.filter(alert => alert.area === selectedArea)

  return (
    <main className="dashboard">

      <div className="page-heading">
        <div>
          <h2>{titles[selectedArea]}</h2>
          <p>Acompanhamento das áreas da estação</p>
        </div>
      </div>

      <section className="indicators">

        <div className="indicator-card">
          <span>Equipamentos</span>
          <strong>{currentIndicators.total}</strong>
          <small>Total cadastrado</small>
        </div>

        <div className="indicator-card">
          <span>Operacionais</span>
          <strong>{currentIndicators.operational}</strong>
          <small>Exemplo ilustrativo</small>
        </div>

        <div className="indicator-card">
          <span>Em atenção</span>
          <strong>{currentIndicators.attention}</strong>
          <small>Exemplo ilustrativo</small>
        </div>

      </section>

      <section className="alerts-section">

        <h2>Alertas prioritários</h2>

        {filteredAlerts.length > 0 ? (

          filteredAlerts.map(alert => (

            <div
              className={`alert-card priority-${alert.priority.toLowerCase()}`}
              key={alert.id}
            >

              <strong>{alert.equipment}</strong>

              <p>{alert.description}</p>

              <div className="alert-details">
                <span className="alert-priority">
                  Prioridade: {alert.priority}
                </span>

                <span className="alert-area">
                  Área: {alert.area}
                </span>
              </div>

            </div>

          ))

        ) : (

          <p className="no-alerts">
            Nenhum alerta registrado para esta área.
          </p>

        )}

      </section>

    </main>
  )
}

export default Dashboard
