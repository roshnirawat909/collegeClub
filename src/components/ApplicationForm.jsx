import React, { useState } from "react";
function ApplicationForm() {
      const [form, setForm] = useState({ name: '', branch: '', year: '', email: '', reason: '' });

      const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Application submitted:', form);
        alert('Application submitted!');
        setForm({ name: '', branch: '', year: '', email: '', reason: '' });
      };

      const updateForm = (field, value) => setForm({ ...form, [field]: value });

      return (
        <div className="section bg-white">
          <h2 className="text-2xl mb-4">Club Application</h2>
          <form className="form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" value={form.name} onChange={(e) => updateForm('name', e.target.value)} className="border p-2 rounded" required />
            <input type="text" placeholder="Branch" value={form.branch} onChange={(e) => updateForm('branch', e.target.value)} className="border p-2 rounded" required />
            <input type="number" placeholder="Year" value={form.year} 
            onChange={(e) => updateForm('year', e.target.value)} className="border p-2 rounded" required />
            <input type="email" placeholder="Email" value={form.email} onChange={(e) => updateForm('email', e.target.value)} className="border p-2 rounded" required />
            <textarea placeholder="Reason to join" value={form.reason} onChange={(e) => updateForm('reason', e.target.value)} className="border p-2 rounded" required></textarea>
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Apply</button>
          </form>
        </div>
      );
    }

    export default ApplicationForm;
