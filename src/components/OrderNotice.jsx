import useOrders from '../hooks/useOrders'
import AppButton from './ui/AppButton'

function OrderNotice() {
  const { notice, dismissNotice } = useOrders()

  return (
    <div>
      <p role="status">{notice}</p>
      {notice && (
        <AppButton variant="secondary" onClick={dismissNotice}>
          Закрити повідомлення
        </AppButton>
      )}
    </div>
  )
}

export default OrderNotice