import { useState, useEffect } from 'react'

const zones = ['Library', 'Admin Block', 'R&D Block', 'Hostel Gate', 'Food Court', 'Sports Arena']
const random = (min, max) => Math.random() * (max - min) + min
const getRovers = () => zones.map((zone, i) => ({
  id: `R-0${i + 1}`,
  zone,
  battery: Math.round(random(20, 95)),
  temp: random(32, 42).toFixed(1),
  sonar: Math.round(random(30, 250)),
  speed: random(0.5, 2.5).toFixed(1),
}))

export default function App() {
  const [rovers, setRovers] = useState(getRovers)
  const [time, setTime] = useState(new Date())
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState('R-01')

  useEffect(() => {
    const clock = setInterval(() => setTime(new Date()), 1000)
    const data = setInterval(() => setRovers(getRovers()), 4000)
    return () => { clearInterval(clock); clearInterval(data) }
  }, [])

  const average = Math.round(rovers.reduce((sum, r) => sum + r.battery, 0) / rovers.length)
  const cards = [
    ['ROVERS ONLINE', `${rovers.length} / ${rovers.length}`, 'Active rover units'],
    ['AVERAGE BATTERY', `${average}%`, 'Fleet battery level'],
    ['OPEN ALERTS', rovers.filter(r => r.battery < 40).length, 'Requires attention'],
    ['DISTANCE TODAY', '13.6 km', 'Total simulated distance'],
  ]
  const shown = rovers.filter(r => `${r.id} ${r.zone}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <header className="topbar">
        <div className="brand">
          <div className="logo">N</div>
          <div><h1>NETRA</h1><p>ROBOT MISSION CONTROL</p></div>
        </div>
        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#fleet">Fleet</a>
          <a href="#fleet">Telemetry</a>
          <a href="#dashboard">Alerts</a>
        </nav>
        <div className="online">● SYSTEM ONLINE <b>{time.toLocaleTimeString()}</b></div>
        <button onClick={() => alert(`Mission dispatched to ${selected}`)}>+ Dispatch Mission</button>
      </header>

      <main id="dashboard">
        <div className="grid">
          {cards.map(([title, value, note]) => (
            <div className="card" key={title}>
              <small>{title}</small>
              <h2>{value}</h2>
              <p>{note}</p>
            </div>
          ))}
        </div>

        <div className="heading">
          <div><h2>Fleet Overview</h2><p>Monitor all campus rover activities.</p></div>
          <span className="live">● LIVE MONITORING</span>
        </div>

        <section className="card" id="fleet">
          <div className="heading">
            <div><h3>Fleet Management</h3><p>Campus rover information</p></div>
            <input placeholder="Search rover or zone..." value={search}
              onChange={e => setSearch(e.target.value)} />
          </div>
          <table>
            <thead>
              <tr>
                <th>Rover ID</th><th>Zone</th><th>Status</th><th>Battery</th>
                <th>Temperature</th><th>Sonar Distance</th><th>Speed</th>
              </tr>
            </thead>
            <tbody>
              {shown.map(r => (
                <tr key={r.id} className={r.id === selected ? 'selected' : ''}
                  onClick={() => setSelected(r.id)}>
                  <td>{r.id}</td><td>{r.zone}</td><td className="status">Online</td>
                  <td>{r.battery}%</td><td>{r.temp}°C</td>
                  <td>{r.sonar} cm</td><td>{r.speed} m/s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </>
  )
}