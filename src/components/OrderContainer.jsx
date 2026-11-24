import OrderSection from './OrderSection'
import useServiceSelection from '../hooks/useServiceSelection'

function OrderContainer() {
  const { selectedId, selectedItem, clearSelection } = useServiceSelection()

  return (
    <OrderSection
      key={selectedId ?? 'empty'}
      item={selectedItem}
      onClearSelection={clearSelection}
    />
  )
}

export default OrderContainer