import { useState, useEffect } from 'react'
import Header from './assets/components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './assets/components/Kpi'
import Dashboard from './assets/components/Dashboard'
import Fleet from './assets/components/Fleet'
import './App.css'

function App() {
  const [rovers, setRovers] = useState(initialRovers);

  // Simulate rover telemetry
  useEffect(() => {
    const timer = setInterval(() => {
      setRovers(previousRovers =>
        previousRovers.map(rover => ({
          ...rover,
          battery: Math.max(0, rover.battery - Math.random() * 0.2),
          temperature: rover.temperature + (Math.random() - 0.5) * 0.5
        }))
      );
    }, 2000);

    // Cleanup interval
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Header />
      <main className='page'>
        <Kpi rovers={rovers} />
        <Dashboard />
        <Fleet rovers={rovers} />
      </main>
    </>
  )
}

export default App