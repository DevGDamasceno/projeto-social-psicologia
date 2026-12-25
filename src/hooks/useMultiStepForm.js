import { useState } from 'react';
import { validateFields } from '../utils/validation.js';

function emptyValue(field) {
  if (field.type === 'checkboxes' || field.type === 'availability') return [];
  if (field.type === 'consent') return false;
  return '';
}

function initialValues(steps) {
  const fields = steps.flatMap((step) => step.fields).filter((field) => field.type !== 'note');
  return Object.fromEntries(fields.map((field) => [field.name, emptyValue(field)]));
}

// Campos com `resetWhenChanges` são limpos quando o resultado dessa função muda.
function applyResets(steps, previous, next) {
  for (const field of steps.flatMap((step) => step.fields)) {
    const condition = field.resetWhenChanges;
    if (condition && condition(previous) !== condition(next)) next[field.name] = emptyValue(field);
  }
  return next;
}

export default function useMultiStepForm(steps) {
  const [values, setValues] = useState(() => initialValues(steps));
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);

  function setValue(name, value) {
    setValues((current) => applyResets(steps, current, { ...current, [name]: value }));
    // O erro some assim que a pessoa começa a corrigir.
    setErrors((current) => {
      if (!current[name]) return current;
      const { [name]: _removed, ...rest } = current;
      return rest;
    });
  }

  function validateStep(index) {
    const found = validateFields(steps[index].fields, values);
    setErrors(found);
    const ok = Object.keys(found).length === 0;
    if (!ok) setFailedAttempts((n) => n + 1);
    return ok;
  }

  function goTo(index) {
    setErrors({});
    setStep(index);
  }

  return { values, errors, step, failedAttempts, setValue, validateStep, goTo };
}
