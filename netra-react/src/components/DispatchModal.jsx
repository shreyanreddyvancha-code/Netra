import React, { useState } from 'react'

const CAMPUS_ZONES = [
  "Library",
  "Admin Block",
  "R&D Block",
  "Hostel Gate",
  "Food Court",
  "Sports Arena",
  "Innovation Hub",
  "Main Gate",
];

function DispatchModal({ isOpen, rovers, onClose, onDispatch }) {
  const [targetId, setTargetId] = useState(rovers[0]?.id || "NEW");
  const [zone, setZone] = useState(CAMPUS_ZONES[0]);
  const [missionType, setMissionType] = useState("Patrol");

  if (!isOpen) {
    return null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    onDispatch({ targetId, zone, missionType });
    onClose();
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Dispatch Mission">
      <div className="modal-card">
        <div className="modal-header">
          <h3>Dispatch Rover Mission</h3>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="dispatch-rover">Rover Unit</label>
            <select
              id="dispatch-rover"
              value={targetId}
              onChange={(event) => setTargetId(event.target.value)}
            >
              {rovers.map((rover) => (
                <option key={rover.id} value={rover.id}>
                  {rover.id} ({rover.zone} · {rover.battery.toFixed(0)}%)
                </option>
              ))}
              <option value="NEW">+ Deploy New Rover Unit</option>
            </select>
          </div>

          <div className="modal-field">
            <label htmlFor="dispatch-zone">Target Campus Zone</label>
            <select
              id="dispatch-zone"
              value={zone}
              onChange={(event) => setZone(event.target.value)}
            >
              {CAMPUS_ZONES.map((campusZone) => (
                <option key={campusZone} value={campusZone}>
                  {campusZone}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-field">
            <label htmlFor="dispatch-type">Mission Type</label>
            <select
              id="dispatch-type"
              value={missionType}
              onChange={(event) => setMissionType(event.target.value)}
            >
              <option value="Patrol">Autonomous Patrol</option>
              <option value="Delivery">Campus Delivery</option>
              <option value="Inspection">Thermal & Sonar Scan</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Launch Mission
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DispatchModal
