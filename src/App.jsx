import { Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout'
import OrdersLayout from './components/OrdersLayout'
import HomePage from './pages/HomePage'
import ServiceListPage from './pages/ServiceListPage'
import ServiceDetailsPage from './pages/ServiceDetailsPage'
import OrdersPage from './pages/OrdersPage'
import OrderCreatePage from './pages/OrderCreatePage'
import OrderDetailsPage from './pages/OrderDetailsPage'
import OrderEditPage from './pages/OrderEditPage'
import NotFoundPage from './pages/NotFoundPage'
import { services } from './data/services'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout items={services} />}>
        <Route index element={<HomePage />} />

        <Route path="services">
          <Route index element={<ServiceListPage items={services} />} />
          <Route
            path=":serviceId"
            element={<ServiceDetailsPage items={services} />}
          />
        </Route>

        <Route path="orders" element={<OrdersLayout />}>
          <Route index element={<OrdersPage items={services} />} />

          <Route path="new" element={<OrderCreatePage items={services} />} />
          <Route
            path=":orderId"
            element={<OrderDetailsPage items={services} />}
          />
          <Route
            path=":orderId/edit"
            element={<OrderEditPage items={services} />}
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App