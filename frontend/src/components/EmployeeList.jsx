const currency = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' });

function formatDate(value) {
  if (!value) return '';
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString();
}

function EmployeeList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return <p className="empty">No employees found.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th className="num">Salary</th>
            <th>Hire Date</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>
                {employee.firstName} {employee.lastName}
              </td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.position}</td>
              <td className="num">{currency.format(employee.salary)}</td>
              <td>{formatDate(employee.hireDate)}</td>
              <td className="actions">
                <button type="button" className="secondary" onClick={() => onEdit(employee)}>
                  Edit
                </button>
                <button type="button" className="danger" onClick={() => onDelete(employee)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
