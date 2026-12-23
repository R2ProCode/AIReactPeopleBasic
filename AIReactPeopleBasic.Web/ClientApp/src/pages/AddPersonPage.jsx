import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddPersonPage({ onAdd }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', age: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function updateField(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    if (!firstName || !lastName) {
      setError('Please enter a first and last name.');
      return;
    }
    onAdd({ firstName, lastName, age: Number(form.age) });
    navigate('/people');
  }

  return (
    <>
      <div className="page-heading">
        <div className="eyebrow">DIRECTORY</div>
        <h1>Add a person</h1>
        <p>Enter the details to add someone to the list.</p>
      </div>
      <section className="card form-card">
        <form onSubmit={handleSubmit}>
          <div className="fields">
            <label>First name
              <input name="firstName" value={form.firstName} onChange={updateField} placeholder="e.g. Alex" maxLength={100} required />
            </label>
            <label>Last name
              <input name="lastName" value={form.lastName} onChange={updateField} placeholder="e.g. Morgan" maxLength={100} required />
            </label>
            <label>Age
              <input name="age" type="number" value={form.age} onChange={updateField} placeholder="e.g. 28" min="0" max="150" step="1" required />
            </label>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="primary" type="submit">+ Add person</button>
        </form>
      </section>
    </>
  );
}
