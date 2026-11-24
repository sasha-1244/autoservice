import { Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout'
import CatalogSection from './components/CatalogSection'
import OrderContainer from './components/OrderContainer'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import { services } from './data/services'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout items={services} />}>
        <Route index element={<HomePage />} />
        <Route
          path="services"
          element={
            <>
              <CatalogSection items={services} />
              <OrderContainer />
            </>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App