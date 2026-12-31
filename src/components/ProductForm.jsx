import { useState } from 'react';

const empty = { title: '', price: '', stock: '', description: '' };

export default function ProductForm({ initialValues = empty, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, price, stock } = values;

    if (!title.trim() || price === '' || stock === '') {
      return setError('Completá nombre, precio y stock');
    }
    if (Number(price) <= 0 || Number(stock) < 0) {
      return setError('Revisá el precio y el stock');
    }

    setError('');
    setSaving(true);
    try {
      await onSubmit({ ...values, price: Number(price), stock: Number(stock) });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Nombre
        <input name="title" value={values.title} onChange={handleChange} />
      </label>
      <label>
        Precio (US$)
        <input name="price" type="number" step="0.01" value={values.price} onChange={handleChange} />
      </label>
      <label>
        Stock
        <input name="stock" type="number" value={values.stock} onChange={handleChange} />
      </label>
      <label>
        Descripción
        <textarea name="description" value={values.description} onChange={handleChange} />
      </label>
      {error && <p className="error">{error}</p>}
      <button disabled={saving}>{saving ? 'Guardando...' : 'Guardar'}</button>
    </form>
  );
}