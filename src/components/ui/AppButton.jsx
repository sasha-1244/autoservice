import styled from 'styled-components'

const Btn = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid #1e5aa8;
  cursor: pointer;
  font-size: 16px;
  background: ${({ $variant }) => ($variant === 'primary' ? '#1e5aa8' : '#fff')};
  color: ${({ $variant }) => ($variant === 'primary' ? '#fff' : '#1e5aa8')};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

function AppButton({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  onClick,
  ...rest
}) {
  return (
    <Btn
      type={type}
      $variant={variant}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Btn>
  )
}

export default AppButton