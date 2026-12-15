import { useState } from 'react';

/**
 * Small form helper shared by every form on the site.
 *
 *   const form = useForm({ initial, validate, onSubmit });
 *   <input {...form.field('email')} />
 *
 * status: 'idle' | 'submitting' | 'success' | 'error'
 */
export function useForm({ initial, validate, onSubmit }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);

  const setValue = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };

  /** Merge several values at once (e.g. pre-filling from the URL). */
  const patch = (obj) => setValues((v) => ({ ...v, ...obj }));

  const onChange = (e) => setValue(e.target.name, e.target.value);
  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  /** Spread onto an input/select/textarea: value, handlers and aria state. */
  const field = (name, idPrefix = '') => {
    const err = touched[name] ? errors[name] : undefined;
    const id = `${idPrefix}${name}`;
    return {
      id,
      name,
      value: values[name],
      onChange,
      onBlur,
      'aria-invalid': err ? 'true' : 'false',
      'aria-describedby': err ? `${id}-error` : undefined,
    };
  };

  const errorFor = (name) => (touched[name] ? errors[name] : undefined);

  const handleSubmit = async (e, idPrefix = '') => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    const first = Object.keys(values).find((k) => found[k]);
    if (first) {
      document.getElementById(`${idPrefix}${first}`)?.focus();
      return;
    }
    setStatus('submitting');
    try {
      const res = await onSubmit(values);
      setResult(res ?? null);
      setStatus('success');
    } catch (err) {
      setResult(err);
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setStatus('idle');
    setResult(null);
  };

  return { values, setValue, patch, errors, touched, status, result, field, errorFor, handleSubmit, reset };
}
