import React from 'react'

function Dashboard({ lastMission }) {
  return (
    <section id="dashboard" className="section-heading">
      <div>
        <h2>Fleet Overview</h2>
        <p>Monitor all campus rover activities, telemetry, and thermal health.</p>
      </div>
      <div className="heading-badges">
        {lastMission && <span className="mission-toast">{lastMission}</span>}
        <span className="live-tag">● LIVE MONITORING</span>
      </div>
    </section>
  );
}

export default Dashboard
