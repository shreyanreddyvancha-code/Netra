import React, { useState } from 'react'
import {
  getBatteryTone,
  getStatusTone,
  getTemperatureTone,
} from '../utils/telemetry'

const FILTER_OPTIONS = ["All", "Online", "Charging", "Alerts"];

function Fleet({ rovers, selectedRoverId, onSelectRover }) {
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredRovers = rovers.filter((rover) => {
    const query = searchText.trim().toLowerCase();
    const matchesSearch =
      rover.id.toLowerCase().includes(query) ||
      rover.zone.toLowerCase().includes(query);

    if (!matchesSearch) return false;
    if (activeFilter === "Online") return rover.status === "Online";
    if (activeFilter === "Charging") return rover.status === "Charging";
    if (activeFilter === "Alerts") {
      return rover.battery < 20 || rover.temperature > 35;
    }
    return true;
  });

  return (
    <section className="panel" id="fleet">
      <div className="panel-title">
        <div>
          <h2>Fleet Management</h2>
          <p>Click any rover row to inspect live telemetry below</p>
        </div>

        <div className="fleet-controls">
          <div className="filter-pills">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={`filter-pill ${
                  activeFilter === option ? "is-active" : ""
                }`}
                onClick={() => setActiveFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <input
            type="search"
            id="rover-search"
            placeholder="Search rover or zone..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Rover ID</th>
              <th>Zone</th>
              <th>Status</th>
              <th>Battery</th>
              <th>Temp</th>
              <th>Sonar</th>
              <th>Speed</th>
            </tr>
          </thead>

          <tbody>
            {filteredRovers.map((rover) => {
              const batteryTone = getBatteryTone(rover.battery);
              const tempTone = getTemperatureTone(rover.temperature);
              const statusTone = getStatusTone(rover.status);

              return (
                <tr
                  key={rover.id}
                  className={
                    rover.id === selectedRoverId ? "rover-row--selected" : ""
                  }
                  onClick={() => onSelectRover(rover.id)}
                >
                  <td>
                    <span className="rover-id-badge">{rover.id}</span>
                  </td>
                  <td>{rover.zone}</td>
                  <td>
                    <span className={`status-badge status-badge--${statusTone}`}>
                      {rover.status}
                    </span>
                  </td>
                  <td>
                    <div className="battery-cell">
                      <div className="battery-track">
                        <div
                          className={`battery-fill battery-fill--${batteryTone}`}
                          style={{ width: `${Math.min(100, rover.battery)}%` }}
                        />
                      </div>
                      <span>{rover.battery.toFixed(2)}%</span>
                    </div>
                  </td>
                  <td>
                    <span className={`temp-pill temp-pill--${tempTone}`}>
                      {rover.temperature.toFixed(1)}°C
                    </span>
                  </td>
                  <td>{Math.round(rover.sonar)} cm</td>
                  <td>{rover.speed.toFixed(1)} m/s</td>
                </tr>
              );
            })}
            {filteredRovers.length === 0 && (
              <tr>
                <td colSpan="7">No matching rover found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Fleet
