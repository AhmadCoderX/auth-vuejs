import { configure } from 'vee-validate'

// Configure VeeValidate for testing environment
configure({
  validateOnInput: false,
  validateOnChange: false,
  validateOnBlur: false,
  validateOnModelUpdate: false
})
