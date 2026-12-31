import React from 'react'
import { getStatusTone } from '../utils/telemetry'

function Telemetry({ rovers, selectedRoverId, onSelectRover, onUpdateRover }) {
  const activeRover =
    rovers.find((rover) => rover.id === selectedRoverId) || rovers[0];

  if (!activeRover) {
    return null;
  }

  const sonarPercent = Math.min(100, Math.max(0, (activeRover.sonar / 200) * 100));
  const tempPercent = Math.min(100, Math.max(0, ((activeRover.temperature - 20) / 30) * 100));
  const speedPercent = Math.min(100, Math.max(0, (activeRover.speed / 2.5) * 100));
  const nextStatus = activeRover.status === "Charging" ? "Online" : "Charging";

  return (
    <section className="panel" id="telemetry">
      <div className="panel-title">
        <div>
          <h2>Live Telemetry Inspector</h2>
          <p>Select any rover to monitor live sensors and issue commands</p>
        </div>
      </div>

      <div className="telemetry-layout">
        <div className="telemetry-selector">
          {rovers.map((rover) => (
            <button
              key={rover.id}
              type="button"
              className={`telemetry-tab ${
                rover.id === activeRover.id ? "is-selected" : ""
              }`}
              onClick={() => onSelectRover(rover.id)}
            >
              <div>
                <span>{rover.id}</span>
                <small>{rover.zone}</small>
              </div>
              <span>{rover.battery.toFixed(0)}%</span>
            </button>
          ))}
        </div>

        <div className="telemetry-deck">
          <div className="telemetry-deck-header">
            <div>
              <h3>
                {activeRover.id} — {activeRover.zone}
              </h3>
              <p>
                Status:{" "}
                <span
                  className={`status-badge status-badge--${getStatusTone(
                    activeRover.status
                  )}`}
                >
                  {activeRover.status}
                </span>
              </p>
            </div>

            <div className="telemetry-actions">
              <button
                type="button"
                className="action-btn action-btn--charge"
                onClick={() =>
                  onUpdateRover(activeRover.id, {
                    battery: Math.min(100, activeRover.battery + 15),
                  })
                }
              >
                +15% Boost Charge
              </button>
              <button
                type="button"
                className="action-btn action-btn--cool"
                onClick={() =>
                  onUpdateRover(activeRover.id, {
                    temperature: Math.max(28, activeRover.temperature - 5),
                  })
                }
              >
                Cool Thermal (-5°C)
              </button>
              <button
                type="button"
                className="action-btn"
                onClick={() =>
                  onUpdateRover(activeRover.id, {
                    status: nextStatus,
                    speed: nextStatus === "Charging" ? 0 : 1.1,
                  })
                }
              >
                Set {nextStatus}
              </button>
            </div>
          </div>

          <div className="telemetry-metrics">
            <div className="metric-box">
              <span>BATTERY CHARGE</span>
              <strong>{activeRover.battery.toFixed(1)}%</strong>
              <div className="metric-bar">
                <div
                  className="metric-bar-fill metric-bar-fill--emerald"
                  style={{ width: `${Math.min(100, activeRover.battery)}%` }}
                />
              </div>
            </div>

            <div className="metric-box">
              <span>CORE TEMPERATURE</span>
              <strong>{activeRover.temperature.toFixed(1)}°C</strong>
              <div className="metric-bar">
                <div
                  className="metric-bar-fill metric-bar-fill--amber"
                  style={{ width: `${tempPercent}%` }}
                />
              </div>
            </div>

            <div className="metric-box">
              <span>SONAR CLEARANCE</span>
              <strong>{Math.round(activeRover.sonar)} cm</strong>
              <div className="metric-bar">
                <div
                  className="metric-bar-fill metric-bar-fill--cyan"
                  style={{ width: `${sonarPercent}%` }}
                />
              </div>
            </div>

            <div className="metric-box">
              <span>SPEED / DISTANCE</span>
              <strong>
                {activeRover.speed.toFixed(1)} m/s · {activeRover.distance.toFixed(1)} km
              </strong>
              <div className="metric-bar">
                <div
                  className="metric-bar-fill metric-bar-fill--violet"
                  style={{ width: `${speedPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Telemetry
