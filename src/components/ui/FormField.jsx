import { cloneElement } from 'react'
import styled from 'styled-components'

const Wrap = styled.div`
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const Hint = styled.small`
  color: #666;
`

function FormField({ id, label, hint, children }) {
  const hintId = `${id}-hint`

  return (
    <Wrap>
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, {
        id,
        'aria-describedby': hint ? hintId : undefined,
      })}
      {hint && <Hint id={hintId}>{hint}</Hint>}
    </Wrap>
  )
}

export default FormField