import { useState } from 'react';

// Inline edit form for an existing application, reusing the PATCH route.
// Clearing the package or date sends null, which removes the value.
export default function EditApplication({ app, onUpdate, onCancel }) {
  const [form, setForm] = useState({
    company: app.company ?? '',
    role: app.role ?? '',
    packageLpa: app.packageLpa == null ? '' : String(app.packageLpa),
    nextDate: app.nextDate ? new Date(app.nextDate).toISOString().slice(0, 10) : '',
  });
  const setField = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const data = {
      company: form.company.trim(),
      role: form.role.trim(),
      packageLpa: form.packageLpa.trim() === '' ? null : Number(form.packageLpa),
      nextDate: form.nextDate === '' ? null : form.nextDate,
    };
    const ok = await onUpdate(data);
    if (ok) onCancel();
  }

  return (
    <form onSubmit={submit}>
      <label>
        Company
        <input aria-label={`Company for ${app.company}`} value={form.company} onChange={setField('company')} />
      </label>
      <label>
        Role
        <input aria-label={`Role for ${app.company}`} value={form.role} onChange={setField('role')} />
      </label>
      <label>
        Package (LPA)
        <input aria-label={`Package for ${app.company}`} type="number" min="0" step="any" value={form.packageLpa} onChange={setField('packageLpa')} />
      </label>
      <label>
        Next round date
        <input aria-label={`Next round date for ${app.company}`} type="date" value={form.nextDate} onChange={setField('nextDate')} />
      </label>
      <button type="button" onClick={onCancel}>Cancel</button>
      <button type="submit">Save</button>
    </form>
  );
}
