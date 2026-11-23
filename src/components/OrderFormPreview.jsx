import { useState } from 'react'
import FormField from './ui/FormField'
import AppButton from './ui/AppButton'

function OrderFormPreview({ idPrefix }) {
  const [problem, setProblem] = useState('')

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <p>
        <em>Це макет форми: введені дані не зберігаються.</em>
      </p>

      <FormField
        id={`${idPrefix}-client`}
        label="Ім'я клієнта"
        hint="Як до вас звертатися"
      >
        <input type="text" />
      </FormField>

      <FormField
        id={`${idPrefix}-car`}
        label="Марка й модель авто"
        hint="Наприклад, Skoda Octavia"
      >
        <input type="text" />
      </FormField>

      <FormField
        id={`${idPrefix}-problem`}
        label="Опис проблеми"

        hint="Коротко опишіть, що не так"
      >
        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
        />
      </FormField>

      <AppButton variant="secondary" onClick={() => setProblem('')}>
        Очистити текст
      </AppButton>
    </form>
  )
}

export default OrderFormPreview