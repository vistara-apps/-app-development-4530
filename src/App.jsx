import { Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { Dashboard } from './pages/Dashboard'
import { StoreBuilder } from './pages/StoreBuilder'
import { ABTesting } from './pages/ABTesting'
import { SocialChannels } from './pages/SocialChannels'
import { Templates } from './pages/Templates'
import { AppShell } from './components/AppShell'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="builder/:storeId?" element={<StoreBuilder />} />
        <Route path="testing" element={<ABTesting />} />
        <Route path="social" element={<SocialChannels />} />
        <Route path="templates" element={<Templates />} />
      </Route>
    </Routes>
  )
}

export default App