import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Field from './Field.jsx';
import Summary from './Summary.jsx';
import useMultiStepForm from '../hooks/useMultiStepForm.js';
import { enviarInscricao } from '../services/inscricoes.js';
import { isVisible } from '../utils/validation.js';

export default function MultiStepForm({ type, steps, title, intro, nextSteps, aside }) {
  const { values, errors, step, failedAttempts, setValue, validateStep, goTo } = useMultiStepForm(steps);
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const previousStep = useRef(step);
  const done = step === steps.length;
  const current = steps[step];
  const last = step === steps.length - 1;

  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (failedAttempts) formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [failedAttempts]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending' || !validateStep(step)) return;
    if (!last) return goTo(step + 1);

    const payload = Object.fromEntries(
      steps
        .flatMap((item) => item.fields)
        .filter((field) => field.type !== 'note' && isVisible(field, values))
        .map((field) => [field.name, values[field.name]]),
    );
    setStatus('sending');
    try {
      await enviarInscricao(type, payload);
      setStatus('idle');
      goTo(steps.length);
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className={`form-page form-${type}`}>
      <div className="form-banner">
        <div className="container narrow">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </div>

      <div className="container narrow">
        {done ? (
          <div className="confirmation">
            <h2 ref={headingRef} tabIndex={-1}>Simulação concluída</h2>
            <p>Este é um protótipo: nada foi enviado nem salvo. Se o site já estivesse no ar, o próximo passo seria este:</p>
            <ol className="next-steps">
              {nextSteps.map((item) => <li key={item}>{item}</li>)}
            </ol>
            <h2 className="summary-title">Resumo do que você preencheu</h2>
            <Summary steps={steps} values={values} />
            <Link to="/" className="btn btn-dark">Voltar ao início</Link>
          </div>
        ) : (
          <>
            <p className="prototype-note">Protótipo: nada do que você preencher aqui é enviado ou salvo.</p>
            {aside}

            <div className="progress">
              <h2 ref={headingRef} tabIndex={-1}>
                <span className="progress-count">Etapa {step + 1} de {steps.length}</span>
                <span className="sr-only">: </span>
                {current.title}
              </h2>
              <div className="progress-track" aria-hidden="true">
                {steps.map((item, index) => <span key={item.title} className={index <= step ? 'is-on' : ''} />)}
              </div>
            </div>

            <form ref={formRef} noValidate onSubmit={handleSubmit}>
              <p className="help">Os campos sem a marca “opcional” são obrigatórios.</p>
              {current.fields.map((field) => {
                if (field.type === 'note') {
                  return (
                    <div key={field.name} aria-live="polite">
                      {isVisible(field, values) && <p className="field-note">{field.text}</p>}
                    </div>
                  );
                }
                if (!isVisible(field, values)) return null;
                return (
                  <Field
                    key={field.name}
                    field={field}
                    value={values[field.name]}
                    values={values}
                    error={errors[field.name]}
                    onChange={(value) => setValue(field.name, value)}
                  />
                );
              })}

              {status === 'error' && (
                <p className="error" role="alert">Não foi possível concluir. Tente de novo em instantes.</p>
              )}

              <div className="form-actions">
                {step > 0 && (
                  <button type="button" className="btn btn-outline" onClick={() => goTo(step - 1)} disabled={status === 'sending'}>
                    Voltar
                  </button>
                )}
                <button type="submit" key="submit" className={type === 'atendimento' ? 'btn btn-client' : 'btn btn-pro'} aria-disabled={status === 'sending'}>
                  {status === 'sending' ? 'Concluindo…' : last ? 'Concluir inscrição' : 'Continuar'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
