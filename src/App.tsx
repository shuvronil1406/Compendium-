import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { StorytellerPage } from './pages/StorytellerPage'
import { TechiePage } from './pages/TechiePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page: The Choreographed Animated Hero Gateway */}
        <Route path="/" element={<LandingPage />} />

        {/* Dedicated Route: The Story-Teller (Photography & Videography) */}
        <Route path="/storyteller" element={<StorytellerPage />} />

        {/* Dedicated Route: The Techie (College Developer & Problem Solving) */}
        <Route path="/techie" element={<TechiePage />} />

        {/* Fallback to Landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
