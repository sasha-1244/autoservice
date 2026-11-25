import AppButton from './ui/AppButton'
import FormField from './ui/FormField'

function OrderForm({
  idPrefix,
  serviceName,
  draft,
  errors,
  operationError,
  onChange,
  onBlur,
  onSubmit,
  onReset,
  submitLabel,
  submitting = false,
}) {
  const nameId = `${idPrefix}-service`
  const problemId = `${idPrefix}-problem`
  const hoursId = `${idPrefix}-hours`
  const callbackId = `${idPrefix}-callback`
  const noticeId = `${idPrefix}-notice`
  const hasErrors = Object.keys(errors).length > 0
  const callbackDescribedBy = `${callbackId}-hint${
    errors.needsCallback ? ` ${callbackId}-error` : ''
  }`

  return (
    <form
      noValidate
      aria-label="Форма запису на ремонт"
      aria-describedby={noticeId}
      onSubmit={onSubmit}

    >
      <p id={noticeId}>
        Збережіть зміни кнопкою нижче. Незбережене введення зникає при виході
        зі сторінки або її перезавантаженні.
      </p>

      {hasErrors && <p role="alert">Виправте позначені поля.</p>}
      {errors.serviceId && <p role="alert">{errors.serviceId}</p>}
      {operationError && <p role="alert">{operationError}</p>}

      <FormField id={nameId} label="Послуга">
        <input name="serviceName" value={serviceName} readOnly />
      </FormField>

      <FormField
        id={problemId}
        label="Опис проблеми (обов’язково)"
        hint="Від 10 до 500 символів без крайніх пробілів."
        error={errors.problem}
      >
        <textarea
          name="problem"
          rows={3}
          required
          value={draft.problem}
          onChange={(event) => onChange('problem', event.target.value)}
          onBlur={() => onBlur('problem')}
        />
      </FormField>

      <FormField
        id={hoursId}

        label="Орієнтовна тривалість робіт, год (обов’язково)"
        hint="Ціле число від 1 до 8."
        error={errors.durationHours}
      >
        <input
          name="durationHours"
          type="number"
          min={1}
          max={8}
          step={1}
          required
          value={draft.durationHours}
          onChange={(event) => onChange('durationHours', event.target.value)}
          onBlur={() => onBlur('durationHours')}
        />
      </FormField>

      <div style={{ marginBottom: 12 }}>
        <label htmlFor={callbackId}>
          <input
            id={callbackId}
            name="needsCallback"
            type="checkbox"
            checked={draft.needsCallback}
            onChange={(event) => onChange('needsCallback', event.target.checked)}
            onBlur={() => onBlur('needsCallback')}
            aria-invalid={Boolean(errors.needsCallback)}
            aria-describedby={callbackDescribedBy}
          />{' '}
          Потрібен дзвінок для уточнення
        </label>
        <div>

          <small id={`${callbackId}-hint`} style={{ color: '#666' }}>
            Для робіт понад 4 години дзвінок обов’язковий.
          </small>
        </div>
        {errors.needsCallback && (
          <div>
            <small
              id={`${callbackId}-error`}
              style={{ color: '#b3261e', fontWeight: 600 }}
            >
              {errors.needsCallback}
            </small>
          </div>
        )}
      </div>

      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <AppButton type="submit" disabled={submitting}>
          {submitting ? 'Збереження…' : submitLabel}
        </AppButton>
        <AppButton variant="secondary" onClick={onReset} disabled={submitting}>
          Відновити початкові поля
        </AppButton>
      </div>
    </form>
  )
}

export default OrderForm