function OrderSummary({ serviceName, draft }) {
  const problem = draft.problem.trim()

  return (
    <aside aria-labelledby="order-summary-title">
      <h3 id="order-summary-title">Поточна чернетка</h3>
      <dl>
        <dt>Послуга</dt>
        <dd>{serviceName}</dd>
        <dt>Опис проблеми</dt>
        <dd>{problem || 'Ще не вказано'}</dd>
        <dt>Дзвінок</dt>
        <dd>{draft.needsCallback ? 'Потрібен' : 'Не потрібен'}</dd>
      </dl>
      <p>Цей підсумок не підтверджує запис на ремонт.</p>
    </aside>
  )
}

export default OrderSummary