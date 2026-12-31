import React from 'react'
import { getRoverAlerts } from '../utils/telemetry'

function Alerts({ rovers, onMitigate }) {
  const alerts = getRoverAlerts(rovers);

  return (
    <section className="panel" id="alerts">
      <div className="panel-title">
        <div>
          <h2>Active Fleet Alerts</h2>
          <p>Automated battery and thermal threshold monitoring</p>
        </div>
        <span className="kpi-pill">
          {alerts.length} {alerts.length === 1 ? "Alert" : "Alerts"}
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="alerts-nominal">
          <span>All rovers operating within safe battery and thermal thresholds.</span>
          <span>NOMINAL</span>
        </div>
      ) : (
        <div className="alerts-grid">
          {alerts.map((alert) => (
            <article
              key={alert.id}
              className={`alert-card alert-card--${alert.severity}`}
            >
              <div>
                <div className="alert-card-head">
                  <span className="rover-id-badge">{alert.roverId}</span>
                  <span className="alert-severity">{alert.severity}</span>
                </div>
                <h3>{alert.title}</h3>
                <p>{alert.detail}</p>
              </div>

              <button
                type="button"
                className="alert-fix-btn"
                onClick={() => onMitigate(alert.roverId, alert.type)}
              >
                {alert.type === "battery" ? "Send to Charge" : "Activate Cooling"}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Alerts
