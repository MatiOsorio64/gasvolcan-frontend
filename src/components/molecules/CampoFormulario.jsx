import { Form } from 'react-bootstrap'

function CampoFormulario({ controlId, label, error, select = false, children, ...props }) {
  const Control = select ? Form.Select : Form.Control
  return (
    <Form.Group className="campo-formulario" controlId={controlId}>
      <Form.Label>{label}</Form.Label>
      <Control isInvalid={!!error} {...props}>{children}</Control>
      <Form.Control.Feedback type="invalid" className="mensaje-error">{error}</Form.Control.Feedback>
    </Form.Group>
  )
}

export default CampoFormulario
