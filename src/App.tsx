import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ReelModalProvider } from './context/ReelModalContext'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'

export default function App() {
  return (
    <BrowserRouter>
      <ReelModalProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/motion/:slug" element={<ProjectPage />} />
        </Routes>
      </ReelModalProvider>
    </BrowserRouter>
  )
}
