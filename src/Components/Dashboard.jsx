import React, { useState, useEffect } from "react";
import "./Dashboard.css";

// Fake congestion data
const congestionData = [
  { hour: 0, before: 30, after: 20 },
  { hour: 6, before: 50, after: 35 },
  { hour: 12, before: 70, after: 40 },
  { hour: 18, before: 60, after: 30 },
  { hour: 24, before: 40, after: 25 }
];

// Fake queue lengths
const initialQueues = [
  { junction: "J1", vehicles: 10 },
  { junction: "J2", vehicles: 15 },
  { junction: "J3", vehicles: 7 },
  { junction: "J4", vehicles: 20 }
];

// Fake live feed events
const eventSamples = [
  "🚗 12 vehicles detected at J1",
  "🚌 Bus congestion rising at J2",
  "🚕 Taxi queue building at J3",
  "🚑 Ambulance detected near J4",
  "🚦 Signal J2 turned green",
  "📉 Congestion reduced by 5%"
];

// Fake prediction data
const generatePredictions = () => {
  return Array.from({ length: 6 }, (_, i) => ({
    min: i * 3,
    congestion: Math.floor(Math.random() * 60) + 20
  }));
};

// Simple animated counter hook
const useCounter = (endValue, duration = 1000) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = endValue / (duration / 30);
    const interval = setInterval(() => {
      start += increment;
      if (start >= endValue) {
        start = endValue;
        clearInterval(interval);
      }
      setValue(Math.floor(start));
    }, 30);
    return () => clearInterval(interval);
  }, [endValue, duration]);

  return value;
};

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [signals, setSignals] = useState(["🔴", "🟢", "🟡", "🔴", "🟢"]);
  const [queues, setQueues] = useState(initialQueues);
  const [emergency, setEmergency] = useState(false);
  const [events, setEvents] = useState([eventSamples[0]]);
  const [predictions, setPredictions] = useState(generatePredictions());

  // Animated numbers
  const activeSignals = useCounter(98);
  const vehiclesDetected = useCounter(1250);
  const avgSpeed = useCounter(18);
  const reduction = useCounter(32);
  const fuelSaved = useCounter(1200);
  const co2Reduced = useCounter(3);

  // Auto-update signals, queues, feed, predictions
  useEffect(() => {
    const interval = setInterval(() => {
      const options = ["🔴", "🟢", "🟡"];
      setSignals(signals.map(() => options[Math.floor(Math.random() * 3)]));
      setQueues(
        queues.map(q => ({
          ...q,
          vehicles: Math.floor(Math.random() * 25)
        }))
      );

      // Add live event
      const newEvent =
        eventSamples[Math.floor(Math.random() * eventSamples.length)];
      setEvents(prev => [newEvent, ...prev].slice(0, 6));

      // Update predictions
      setPredictions(generatePredictions());
    }, 5000);

    return () => clearInterval(interval);
  }, [signals, queues]);

  return (
    <div className={`dashboard ${darkMode ? "dark" : "light"}`}>
      {/* Header */}
      <div className="header">
        <h1>🚦 Smart Traffic Management</h1>
        <button
          className="toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle Theme"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Top Grid */}
      <div className="main-grid">
        {/* City Map */}
        <div className="card">
          <h3>📍 City Map</h3>
          <p>5 intersections being monitored</p>
          <div className="signals-grid">
            {signals.map((signal, i) => (
              <div key={i} className="signal">{signal}</div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="card">
          <h3>📊 Key Metrics</h3>
          <p>{activeSignals} Active signals</p>
          <p>{vehiclesDetected} Vehicles detected</p>
          <p>{avgSpeed} mph Average speed</p>
          <p>{reduction}% Reduction in congestion</p>
        </div>

        {/* System Status */}
        <div className="card">
          <h3>⚡ System Status</h3>
          <p>Adaptive Control: ✅ ON</p>
          <p>Last Update: 5 sec ago</p>
          <button
            className="emergency-btn"
            onClick={() => setEmergency(!emergency)}
          >
            {emergency ? "🚑 Emergency Mode: ON" : "Enable Emergency Mode"}
          </button>
        </div>
      </div>

      {/* Middle Grid */}
      <div className="lower-grid">
        {/* Congestion Chart */}
        <div className="card chart-container">
          <h3>📉 Congestion Comparison</h3>
          <div className="chart-wrapper">
            <svg className="chart" viewBox="0 0 120 100" preserveAspectRatio="none">
              {[20, 40, 60, 80].map((y, i) => (
                <line
                  key={i}
                  x1="10"
                  y1={y}
                  x2="110"
                  y2={y}
                  stroke="#888"
                  strokeWidth="0.3"
                  strokeDasharray="2,2"
                />
              ))}
              <polyline
                fill="none"
                stroke="#ef4444"
                strokeWidth="1.5"
                points={congestionData
                  .map(d => `${10 + (d.hour / 24) * 100},${100 - d.before}`)
                  .join(" ")}
              />
              <polyline
                fill="none"
                stroke="#22c55e"
                strokeWidth="1.5"
                points={congestionData
                  .map(d => `${10 + (d.hour / 24) * 100},${100 - d.after}`)
                  .join(" ")}
              />
            </svg>
            <div className="x-axis">
              <span>0h</span><span>6h</span><span>12h</span><span>18h</span><span>24h</span>
            </div>
            <div className="y-axis">
              <span>80%</span><span>60%</span><span>40%</span><span>20%</span>
            </div>
          </div>
          <p className="legend">🔴 Before | 🟢 After</p>
        </div>

        {/* Queue Lengths */}
        <div className="card">
          <h3>🚗 Queue Lengths</h3>
          {queues.map((q, i) => (
            <div key={i} className="queue-bar">
              <span>{q.junction}</span>
              <div className="bar">
                <div
                  className="bar-fill"
                  style={{ "--target-width": `${q.vehicles * 4}px` }}
                ></div>
              </div>
              <span>{q.vehicles}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live Feed + Prediction Row */}
      <div className="extra-grid">
        {/* Live Feed */}
        <div className="card live-feed">
          <h3>📡 Live Feed</h3>
          <ul>
            {events.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>

        {/* Prediction Chart */}
        <div className="card chart-container">
          <h3>🔮 Prediction (Next 15 mins)</h3>
          <div className="chart-wrapper">
            <svg className="chart" viewBox="0 0 120 100" preserveAspectRatio="none">
              {[20, 40, 60, 80].map((y, i) => (
                <line
                  key={i}
                  x1="10"
                  y1={y}
                  x2="110"
                  y2={y}
                  stroke="#888"
                  strokeWidth="0.3"
                  strokeDasharray="2,2"
                />
              ))}
              <polyline
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1.5"
                points={predictions
                  .map((p, i) => `${10 + (i / (predictions.length - 1)) * 100},${100 - p.congestion}`)
                  .join(" ")}
              />
            </svg>
            <div className="x-axis">
              <span>0m</span><span>3m</span><span>6m</span><span>9m</span><span>12m</span><span>15m</span>
            </div>
            <div className="y-axis">
              <span>80%</span><span>60%</span><span>40%</span><span>20%</span>
            </div>
          </div>
          <p className="legend">🔵 Predicted Congestion</p>
        </div>
      </div>

      {/* Impact Summary */}
      <div className="card impact">
        <h3>🌍 Impact Summary</h3>
        <p>⛽ Fuel saved: {fuelSaved} liters/day</p>
        <p>🌱 CO₂ reduced: {co2Reduced} tons/day</p>
      </div>
    </div>
  );
}
