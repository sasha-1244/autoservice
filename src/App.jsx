import { Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout'
import HomePage from './pages/HomePage'
import ServiceListPage from './pages/ServiceListPage'
import ServiceDetailsPage from './pages/ServiceDetailsPage'
import NotFoundPage from './pages/NotFoundPage'
import { services } from './data/services'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout items={services} />}>
        <Route index element={<HomePage />} />
        <Route
          path="services"
          element={<ServiceListPage items={services} />}
        />
        <Route
          path="services/:serviceId"
          element={<ServiceDetailsPage items={services} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App