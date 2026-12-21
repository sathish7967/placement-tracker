import { useState } from 'react';

const EMPTY = { company: '', role: '', packageLpa: '', nextDate: '' };

export default function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const field = (name, label, props) => (
    <label>
      {label}
      <input value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} {...props} />
    </label>
  );

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    // Leave out empty optional fields.
    const data = Object.fromEntries(Object.entries(form).filter(([, v]) => v !== ''));
    if (await onAdd(data)) setForm(EMPTY);
    setSaving(false);
  }

  return (
    <form onSubmit={submit}>
      {field('company', 'Company', { required: true, maxLength: 80 })}
      {field('role', 'Role', { required: true, maxLength: 80 })}
      {field('packageLpa', 'Package (LPA)', { type: 'number', min: 0, step: 'any' })}
      {field('nextDate', 'Next round date', { type: 'date' })}
      <button disabled={saving}>{saving ? 'Adding…' : 'Add application'}</button>
    </form>
  );
}
