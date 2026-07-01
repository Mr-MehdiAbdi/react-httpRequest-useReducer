import { useState } from 'react';

export function useFormFields(initialValues) {
  const [fields, setFields] = useState(initialValues);

  const [errors, setErrors] = useState({});

  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFields((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));

    if (feedback.message) {
      setFeedback({
        type: '',
        message: '',
      });
    }
  }

  function validate(values) {
    const nextErrors = {};

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Please enter a valid email.';
    }

    if (!values.password.trim()) {
      nextErrors.password = 'Password is required.';
    } else if (values.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(fields);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: 'error',
        message: 'Please fix the highlighted fields.',
      });

      return;
    }

    setFeedback({
      type: 'success',
      message: 'Everything looks great. Welcome back!',
    });
  }

  return {
    fields,
    errors,
    feedback,
    handleChange,
    handleSubmit,
  };
}
