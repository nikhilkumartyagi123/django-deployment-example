import { useCallback, useEffect, useMemo, useState } from 'react';
import { logout } from './api/auth';
import { getSession, onUnauthorized } from './api/client';
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from './api/employees';
import AuthForm from './components/AuthForm';
import DeleteConfirmation from './components/DeleteConfirmation';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import SearchFilter from './components/SearchFilter';
import './App.css';

function EmployeeDashboard({ session, onLogout }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [formState, setFormState] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setEmployees(await getEmployees());
    } catch (err) {
      setError(`Could not load employees: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const departments = useMemo(
    () => [...new Set(employees.map((e) => e.department))].sort((a, b) => a.localeCompare(b)),
    [employees],
  );

  if (department && !departments.includes(department)) {
    setDepartment('');
  }
  const activeDepartment = departments.includes(department) ? department : '';

  const filteredEmployees = useMemo(() => {
    const term = search.trim().toLowerCase();
    return employees.filter((e) => {
      const matchesName = !term || `${e.firstName} ${e.lastName}`.toLowerCase().includes(term);
      const matchesDepartment = !activeDepartment || e.department === activeDepartment;
      return matchesName && matchesDepartment;
    });
  }, [employees, search, activeDepartment]);

  const handleSave = async (values) => {
    if (formState?.employee) {
      await updateEmployee(formState.employee.id, { ...values, version: formState.employee.version });
    } else {
      await createEmployee(values);
    }
    setFormState(null);
    await loadEmployees();
  };

  const handleDelete = async () => {
    await deleteEmployee(employeeToDelete.id);
    setEmployeeToDelete(null);
    await loadEmployees();
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Employee Management</h1>
        <div className="header-actions">
          <span className="user-email">{session.email}</span>
          <button type="button" onClick={() => setFormState({ employee: null })}>
            + Add Employee
          </button>
          <button type="button" className="secondary" onClick={onLogout}>
            Sign Out
          </button>
        </div>
      </header>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        department={activeDepartment}
        onDepartmentChange={setDepartment}
        departments={departments}
      />

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="empty">Loading...</p>
      ) : (
        <EmployeeList employees={filteredEmployees} onEdit={(employee) => setFormState({ employee })} onDelete={setEmployeeToDelete} />
      )}

      {formState && (
        <EmployeeForm employee={formState.employee} onSubmit={handleSave} onCancel={() => setFormState(null)} />
      )}

      {employeeToDelete && (
        <DeleteConfirmation
          employee={employeeToDelete}
          onConfirm={handleDelete}
          onCancel={() => setEmployeeToDelete(null)}
        />
      )}
    </div>
  );
}

function App() {
  const [session, setSession] = useState(getSession);

  useEffect(() => {
    onUnauthorized(() => setSession(null));
    return () => onUnauthorized(null);
  }, []);

  const handleLogout = () => {
    logout();
    setSession(null);
  };

  if (!session) {
    return <AuthForm onAuthenticated={setSession} />;
  }

  return <EmployeeDashboard session={session} onLogout={handleLogout} />;
}

export default App;
