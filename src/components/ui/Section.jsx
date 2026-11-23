import styled from 'styled-components'

const Box = styled.section`
  margin-bottom: 32px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-align: left;
`

function Section({ id, title, children }) {
  return (
    <Box id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </Box>
  )
}

export default Section