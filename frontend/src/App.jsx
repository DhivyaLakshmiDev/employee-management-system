
import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:8080/api/employees';

const blank = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
  designation: ''
};

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 1. Load employees
  const load = async () => {
    try {
      const response = await axios.get(API);
      setItems(response.data);
      setError('');
    } catch {
      setError('Backend unavailable. Start Spring Boot on port 8080.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  // 2. Handle input changes
  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    setError('');
    setSuccess('');
  };

  // 3. Add or update employee
  const submit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    const data = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim().toLowerCase(),
      department: form.department.trim(),
      designation: form.designation.trim()
    };

    // Required field validation
    if (Object.values(data).some(value => !value)) {
      setError('All fields are required.');
      return;
    }

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(data.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Duplicate email validation
    const duplicate = items.some(employee =>
      employee.email?.toLowerCase() === data.email &&
      employee.id !== editId
    );

    if (duplicate) {
      setError('This email address already exists.');
      return;
    }

    try {
      if (editId !== null) {
        await axios.put(`${API}/${editId}`, data);
        setSuccess('Employee updated successfully!');
      } else {
        await axios.post(API, data);
        setSuccess('Employee added successfully!');
      }

      setForm(blank);
      setEditId(null);

      await load();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Could not save employee. Please try again.'
      );
    }
  };

  // 4. Edit employee
  const edit = (employee) => {
    setEditId(employee.id);

    setForm({
      firstName: employee.firstName || '',
      lastName: employee.lastName || '',
      email: employee.email || '',
      department: employee.department || '',
      designation: employee.designation || ''
    });

    setError('');
    setSuccess('');

    window.scrollTo(0, 0);
  };

  // 5. Delete employee
  const del = async (id) => {
    if (confirm('Delete this employee?')) {
      try {
        await axios.delete(`${API}/${id}`);

        setSuccess('Employee deleted successfully!');
        setError('');

        await load();

      } catch {
        setError('Delete failed. Please try again.');
      }
    }
  };

  // 6. Search employees
  const visible = items.filter(employee =>
    `${employee.firstName} ${employee.lastName} ${employee.email} ${employee.department || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="wrap">

      {/* Header */}
      <header>
        <div>
          <small>HR MANAGEMENT</small>
          <h1>Employee Management System</h1>
          <p>Manage your team in one place.</p>
        </div>

        <strong>
          {items.length}
          <span>Total employees</span>
        </strong>
      </header>

      {/* Messages */}
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      {/* Employee Form */}
      <section>
        <h2>
          {editId !== null ? 'Edit employee' : 'Add employee'}
        </h2>

        <form onSubmit={submit} className="form">

          {[
            ['firstName', 'First name'],
            ['lastName', 'Last name'],
            ['email', 'Email'],
            ['department', 'Department'],
            ['designation', 'Designation']
          ].map(([name, label]) => (
            <label key={name}>
              {label}

              <input
                name={name}
                value={form[name]}
                onChange={change}
                required
                type={name === 'email' ? 'email' : 'text'}
              />
            </label>
          ))}

          <div>
            <button type="submit">
              {editId !== null ? 'Update' : 'Add employee'}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="muted"
                onClick={() => {
                  setEditId(null);
                  setForm(blank);
                  setError('');
                  setSuccess('');
                }}
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </section>

      {/* Employee List */}
      <section>
        <div className="listhead">
          <div>
            <h2>Employees</h2>
            <p>Search, edit and delete employee records.</p>
          </div>

          <input
            placeholder="Search employees..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Employee Table */}
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {visible.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>

                  <td>
                    {employee.firstName} {employee.lastName}
                  </td>

                  <td>{employee.email}</td>
                  <td>{employee.department || '—'}</td>
                  <td>{employee.designation || '—'}</td>

                  <td>
                    <button
                      className="muted small"
                      onClick={() => edit(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="danger small"
                      onClick={() => del(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!visible.length && <p>No employees found.</p>}
        </div>
      </section>

      <footer>
        React · Spring Boot · Spring Data JPA · MySQL
      </footer>

    </main>
  );
}
