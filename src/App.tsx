import { HashRouter, Route, Routes } from 'react-router-dom'
import { HubLayout } from './components/Layout'
import { Welcome, Features, Privacy } from './pages/Onboarding'
import Home from './pages/Home'
import Glossary from './pages/Glossary'
import { GuideIndex, GuideDetail } from './pages/Guides'
import Checklist from './pages/Checklist'
import Resources from './pages/Resources'
import NotFound from './pages/NotFound'
import { DemoProvider } from './demo/Demo'

export default function App() {
  return (
    <DemoProvider>
      <HashRouter>
        <Routes>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/welcome/features" element={<Features />} />
          <Route path="/welcome/privacy" element={<Privacy />} />
          <Route element={<HubLayout />}>
            <Route index element={<Home />} />
            <Route path="guides" element={<GuideIndex />} />
            <Route path="guides/:id" element={<GuideDetail />} />
            <Route path="glossary" element={<Glossary />} />
            <Route path="glossary/:term" element={<Glossary />} />
            <Route path="resources" element={<Resources />} />
            <Route path="checklist" element={<Checklist />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </DemoProvider>
  )
}
