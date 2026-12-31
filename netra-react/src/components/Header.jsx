import React, { useState, useEffect } from 'react'

function Header({ alertCount = 0, onOpenDispatch }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    function updateClock() {
      setTime(new Date().toLocaleTimeString());
    }
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-logo">N</div>
        <div>
          <h1>NETRA</h1>
          <p>ROBOT MISSION CONTROL</p>
        </div>
      </div>

      <nav>
        <a href="#dashboard">Dashboard</a>
        <a href="#fleet">Fleet</a>
        <a href="#telemetry">Telemetry</a>
        <a href="#alerts">
          Alerts
          {alertCount > 0 && <span className="nav-badge">{alertCount}</span>}
        </a>
      </nav>

      <div className="header-right">
        <span className="online-dot"></span>
        <span>SYSTEM ONLINE</span>
        <strong id="clock">{time}</strong>
      </div>

      <button id="dispatch-open" type="button" onClick={onOpenDispatch}>
        + Dispatch Mission
      </button>
    </header>
  );
}

export default Header
