import AppButton from './ui/AppButton'
import FormField from './ui/FormField'

function OrderForm({
  idPrefix,
  serviceName,
  draft,
  onProblemChange,
  onCallbackChange,
  onReset,
}) {
  const nameId = `${idPrefix}-service`
  const problemId = `${idPrefix}-problem`
  const noticeId = `${idPrefix}-notice`

  return (
    <form
      aria-label="Чернетка запису на ремонт"
      aria-describedby={noticeId}
      onSubmit={(event) => event.preventDefault()}
    >
      <p id={noticeId}>
        Зміни не зберігаються. Чернетка скидається при виході зі сторінки,
        зміні послуги чи запису або перезавантаженні. Надсилання ще
        недоступне.
      </p>

      <FormField id={nameId} label="Послуга">
        <input id={nameId} name="serviceName" value={serviceName} readOnly />
      </FormField>

      <FormField

        id={problemId}
        label="Опис проблеми"
        hint="Опишіть, що саме не так з автомобілем."
      >
        <textarea
          id={problemId}
          name="problem"
          rows={3}
          value={draft.problem}
          onChange={(event) => onProblemChange(event.target.value)}
        />
      </FormField>

      <label>
        <input
          type="checkbox"
          name="needsCallback"
          checked={draft.needsCallback}
          onChange={(event) => onCallbackChange(event.target.checked)}
        />{' '}
        Потрібен дзвінок для уточнення
      </label>

      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <AppButton variant="secondary" onClick={onReset}>
          Очистити поля
        </AppButton>
        <AppButton disabled>Надсилання буде доступне пізніше</AppButton>
      </div>
    </form>
  )
}


export default OrderForm