import { useState } from 'react';

// La access key de Web3Forms puede ser pública
const ACCESS_KEY = '65e7f127-ae8e-4b52-bb00-63d963fd445a';

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const validate = () => {
    if (!values.name.trim()) return 'Ingresá tu nombre';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return 'Ingresá un correo válido';
    if (values.message.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) return setStatus({ type: 'error', text: validationError });

    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: ACCESS_KEY, ...values }),
      });
      const data = await response.json();
      if (!data.success) throw new Error();
      setValues(empty);
      setStatus({ type: 'success', text: '¡Mensaje enviado correctamente!' });
    } catch {
      setStatus({ type: 'error', text: 'No se pudo enviar el mensaje. Intentá de nuevo.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <h1>Contacto</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Nombre
          <input name="name" value={values.name} onChange={handleChange} />
        </label>
        <label>
          Correo electrónico
          <input name="email" type="email" value={values.email} onChange={handleChange} />
        </label>
        <label>
          Mensaje
          <textarea name="message" rows="5" value={values.message} onChange={handleChange} />
        </label>
        {status.text && <p className={status.type}>{status.text}</p>}
        <button disabled={sending}>{sending ? 'Enviando...' : 'Enviar'}</button>
      </form>
    </>
  );
}
