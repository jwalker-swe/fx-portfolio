import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ReelModalProvider } from './context/ReelModalContext'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import Play from './pages/Play'

export default function App() {
  return (
    <BrowserRouter>
      <ReelModalProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/motion/:slug" element={<ProjectPage />} />
          <Route path="/play" element={<Play />} />
        </Routes>
      </ReelModalProvider>
    </BrowserRouter>
  )
}
