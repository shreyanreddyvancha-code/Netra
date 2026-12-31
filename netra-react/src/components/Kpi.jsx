import React from 'react'
import { getRoverAlerts } from '../utils/telemetry'

function Kpi({ rovers }) {
  const onlineCount = rovers.filter((rover) => rover.status === "Online").length;

  const averageBattery =
    rovers.length > 0
      ? rovers.reduce((total, rover) => total + rover.battery, 0) / rovers.length
      : 0;

  const alertCount = getRoverAlerts(rovers).length;

  const totalDistance = rovers.reduce((total, rover) => total + rover.distance, 0);

  return (
    <section className="kpi-grid">
      <article className="kpi-card kpi-card--emerald">
        <div className="kpi-card-top">
          <div className="kpi-icon-wrap">
            <span className="kpi-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="8" width="18" height="10" rx="2" />
                <path d="M12 2v6" />
                <circle cx="9" cy="13" r="1" />
                <circle cx="15" cy="13" r="1" />
                <path d="M7 18v2M17 18v2" />
              </svg>
            </span>
            <span>ROVERS ONLINE</span>
          </div>
          <em className="kpi-pill">ACTIVE</em>
        </div>
        <h2 id="online-count">
          {onlineCount} / {rovers.length}
        </h2>
        <p>Active rover units</p>
      </article>

      <article className="kpi-card kpi-card--sky">
        <div className="kpi-card-top">
          <div className="kpi-icon-wrap">
            <span className="kpi-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="18" height="10" rx="2" />
                <path d="M22 11v2" />
                <path d="M7 11v2M11 11v2" />
              </svg>
            </span>
            <span>AVERAGE BATTERY</span>
          </div>
          <em className="kpi-pill">ENERGY</em>
        </div>
        <h2 id="average-battery">{averageBattery.toFixed(1)}%</h2>
        <p>Fleet battery level</p>
      </article>

      <article
        className={`kpi-card kpi-card--amber ${
          alertCount > 0 ? "kpi-card--alert-active" : ""
        }`}
      >
        <div className="kpi-card-top">
          <div className="kpi-icon-wrap">
            <span className="kpi-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <path d="M12 9v4M12 17h.01" />
              </svg>
            </span>
            <span>OPEN ALERTS</span>
          </div>
          <em className="kpi-pill">{alertCount > 0 ? "ATTENTION" : "CLEAR"}</em>
        </div>
        <h2 id="alert-count">{alertCount}</h2>
        <p>{alertCount > 0 ? "Requires attention" : "All systems nominal"}</p>
      </article>

      <article className="kpi-card kpi-card--indigo">
        <div className="kpi-card-top">
          <div className="kpi-icon-wrap">
            <span className="kpi-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </span>
            <span>DISTANCE TODAY</span>
          </div>
          <em className="kpi-pill">COVERAGE</em>
        </div>
        <h2 id="distance">{totalDistance.toFixed(1)} km</h2>
        <p>Total simulated distance</p>
      </article>
    </section>
  );
}

export default Kpi
