import { useEffect, useState } from 'react'
import Section from './ui/Section'
import AppButton from './ui/AppButton'
import StatusBadge from './StatusBadge'
import OrderForm from './OrderForm'
import OrderSummary from './OrderSummary'

function createEmptyDraft() {
  return { problem: '', needsCallback: false }
}

function OrderSection({ item, onClearSelection }) {
  const [draft, setDraft] = useState(createEmptyDraft)
  const title = item ? `Автосервіс: ${item.name}` : 'Автосервіс'

  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    return () => {
      document.title = previousTitle
    }
  }, [title])

  function handleProblemChange(problem) {
    setDraft((previous) => ({ ...previous, problem }))
  }

  function handleCallbackChange(needsCallback) {
    setDraft((previous) => ({ ...previous, needsCallback }))
  }

  function handleReset() {
    setDraft(createEmptyDraft())
  }

  if (!item) {
    return (
      <Section id="order" title="Запис на ремонт">
        <p>
          Послугу ще не вибрано.{' '}
          <a href="#catalog">Виберіть послугу в каталозі</a>
        </p>
      </Section>
    )
  }

  return (
    <Section id="order" title="Запис на ремонт">
      <p>
        Обрано «{item.name}»: <StatusBadge available={item.available} />
      </p>
      <OrderForm
        idPrefix="order-draft"
        serviceName={item.name}
        draft={draft}
        onProblemChange={handleProblemChange}
        onCallbackChange={handleCallbackChange}
        onReset={handleReset}
      />
      <OrderSummary serviceName={item.name} draft={draft} />
      <AppButton variant="secondary" onClick={onClearSelection}>
        Скасувати вибір і очистити чернетку
      </AppButton>
    </Section>
  )
}

export default OrderSection