import { useState } from 'react'
import PageHeading from './ui/PageHeading'
import Section from './ui/Section'
import AppButton from './ui/AppButton'
import StatusBadge from './StatusBadge'
import OrderForm from './OrderForm'
import OrderSummary from './OrderSummary'
import { validateOrder } from '../domain/orderValidation'

const emptyDraft = { problem: '', durationHours: 1, needsCallback: false }
const fieldOrder = ['problem', 'durationHours', 'needsCallback']

function OrderEditor({
  title,
  item,
  initialDraft = emptyDraft,
  onSave,
  onCancel,
  submitLabel = 'Зберегти',
  cancelLabel = 'Вийти без збереження',
}) {
  const initialValues = {
    problem: initialDraft.problem,
    durationHours: String(initialDraft.durationHours),
    needsCallback: initialDraft.needsCallback,
  }

  const [draft, setDraft] = useState(() => ({ ...initialValues }))
  const [touched, setTouched] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [operationError, setOperationError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const validation = validateOrder({ ...draft, serviceId: item.id }, [item])
  const errors = Object.fromEntries(
    Object.entries(validation.errors).filter(
      ([field]) => attempted || touched[field]
    )
  )
  const isDirty =
    draft.problem !== initialValues.problem ||
    draft.durationHours !== initialValues.durationHours ||
    draft.needsCallback !== initialValues.needsCallback

  function handleChange(field, value) {
    setDraft((previous) => ({ ...previous, [field]: value }))
    setOperationError('')
  }

  function handleBlur(field) {
    setTouched((previous) => ({ ...previous, [field]: true }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return
    setAttempted(true)
    setOperationError('')

    if (!validation.ok) {
      const firstField = fieldOrder.find((field) => validation.errors[field])
      if (firstField) {
        event.currentTarget.elements.namedItem(firstField)?.focus()
      }
      return
    }

    setSubmitting(true)
    const result = await onSave(validation.value)
    setSubmitting(false)
    if (!result.ok) {
      setOperationError(
        result.message || Object.values(result.errors ?? {}).join(' ')
      )
    }
  }

  function handleReset() {
    if (!isDirty) return
    if (!window.confirm('Відкинути введені зміни та відновити початкові поля?')) {
      return
    }
    setDraft({ ...initialValues })
    setTouched({})
    setAttempted(false)
    setOperationError('')
  }

  function handleCancel() {
    if (isDirty && !window.confirm('Вийти та відкинути незбережені зміни?')) {
      return
    }
    onCancel()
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
          errors={errors}
          operationError={operationError}
          onChange={handleChange}
          onBlur={handleBlur}
          onSubmit={handleSubmit}
          onReset={handleReset}
          submitLabel={submitLabel}
        />
        <OrderSummary serviceName={item.name} draft={draft} />
      </Section>
      <AppButton variant="secondary" onClick={handleCancel}>
        {cancelLabel}
      </AppButton>
    </>
  )
}

export default OrderEditor