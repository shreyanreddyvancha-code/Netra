import { useState, useEffect } from 'react'
import Header from './components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './components/Kpi'
import Dashboard from './components/Dashboard'
import Fleet from './components/Fleet'
import Telemetry from './components/Telemetry'
import Alerts from './components/Alerts'
import DispatchModal from './components/DispatchModal'
import { getRoverAlerts } from './utils/telemetry'
import './App.css'

function simulateRoverStep(rover) {
  if (rover.status === "Charging") {
    const rechargedBattery = Math.min(100, rover.battery + 0.8);
    return {
      ...rover,
      battery: rechargedBattery,
      temperature: Math.max(29, rover.temperature - 0.3),
      speed: 0,
      status: rechargedBattery >= 98 ? "Online" : "Charging",
    };
  }

  return {
    ...rover,
    battery: Math.max(0, rover.battery - Math.random() * 0.2),
    temperature: Math.max(26, rover.temperature + (Math.random() - 0.5) * 0.5),
    sonar: Math.min(200, Math.max(55, rover.sonar + (Math.random() - 0.5) * 8)),
    distance: rover.distance + rover.speed * 0.002,
  };
}

function App() {
  const [rovers, setRovers] = useState(initialRovers);
  const [selectedRoverId, setSelectedRoverId] = useState(initialRovers[0].id);
  const [isDispatchOpen, setIsDispatchOpen] = useState(false);
  const [lastMission, setLastMission] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setRovers((previousRovers) => previousRovers.map(simulateRoverStep));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  function handleUpdateRover(roverId, patch) {
    setRovers((previous) =>
      previous.map((rover) =>
        rover.id === roverId ? { ...rover, ...patch } : rover
      )
    );
  }

  function handleMitigateAlert(roverId, alertType) {
    if (alertType === "battery") {
      handleUpdateRover(roverId, { status: "Charging", speed: 0 });
    } else {
      handleUpdateRover(roverId, { temperature: 32, speed: 0.9 });
    }
    setSelectedRoverId(roverId);
  }

  function handleDispatchMission({ targetId, zone, missionType }) {
    if (targetId === "NEW") {
      const nextNum = rovers.length + 1;
      const newId = `R-${String(nextNum).padStart(2, "0")}`;
      const newRover = {
        id: newId,
        zone,
        status: "Online",
        battery: 96,
        temperature: 31,
        sonar: 145,
        speed: 1.4,
        distance: 0.1,
      };
      setRovers((previous) => [...previous, newRover]);
      setSelectedRoverId(newId);
      setLastMission(`Dispatched ${newId} (${missionType}) → ${zone}`);
      return;
    }

    handleUpdateRover(targetId, {
      zone,
      status: "Online",
      speed: 1.4,
    });
    setSelectedRoverId(targetId);
    setLastMission(`Dispatched ${targetId} (${missionType}) → ${zone}`);
  }

  const alertCount = getRoverAlerts(rovers).length;

  return (
    <>
      <Header
        alertCount={alertCount}
        onOpenDispatch={() => setIsDispatchOpen(true)}
      />

      <main className="page">
        <Kpi rovers={rovers} />
        <Dashboard lastMission={lastMission} />
        <Fleet
          rovers={rovers}
          selectedRoverId={selectedRoverId}
          onSelectRover={setSelectedRoverId}
        />
        <Telemetry
          rovers={rovers}
          selectedRoverId={selectedRoverId}
          onSelectRover={setSelectedRoverId}
          onUpdateRover={handleUpdateRover}
        />
        <Alerts rovers={rovers} onMitigate={handleMitigateAlert} />
      </main>

      <DispatchModal
        isOpen={isDispatchOpen}
        rovers={rovers}
        onClose={() => setIsDispatchOpen(false)}
        onDispatch={handleDispatchMission}
      />
    </>
  );
}

export default App
