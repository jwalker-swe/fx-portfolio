import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ReelModalProvider } from './context/ReelModalContext'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import Play from './pages/Play'
import ReelPage from './pages/ReelPage'

import Lab from './pages/Lab'

export default function App() {
  return (
    <BrowserRouter>
      <ReelModalProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reel" element={<ReelPage />} />
          <Route path="/reels" element={<ReelPage />} />
          <Route path="/motion/:slug" element={<ProjectPage />} />
          <Route path="/play" element={<Play />} />
          <Route path="/lab" element={<Lab />} />
        </Routes>
      </ReelModalProvider>
    </BrowserRouter>
  )
}
