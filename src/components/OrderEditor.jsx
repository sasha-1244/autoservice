import { useState } from 'react'
import PageHeading from './ui/PageHeading'
import Section from './ui/Section'
import AppButton from './ui/AppButton'
import StatusBadge from './StatusBadge'
import OrderForm from './OrderForm'
import OrderSummary from './OrderSummary'

const emptyDraft = { problem: '', needsCallback: false }

function OrderEditor({
  title,
  item,
  initialDraft = emptyDraft,
  onCancel,
  cancelLabel = 'Вийти без збереження',
}) {
  const [draft, setDraft] = useState(() => ({ ...initialDraft }))

  function handleProblemChange(problem) {
    setDraft((previous) => ({ ...previous, problem }))
  }

  function handleCallbackChange(needsCallback) {
    setDraft((previous) => ({ ...previous, needsCallback }))
  }

  function handleReset() {
    setDraft({ ...emptyDraft })
  }

  return (
    <>
      <PageHeading title={title} />
      <Section id="order-editor" title="Поля та підсумок">
        <p>
          Послуга «{item.name}»: <StatusBadge available={item.available} />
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
      </Section>
      <AppButton variant="secondary" onClick={onCancel}>
        {cancelLabel}
      </AppButton>
    </>
  )
}

export default OrderEditor