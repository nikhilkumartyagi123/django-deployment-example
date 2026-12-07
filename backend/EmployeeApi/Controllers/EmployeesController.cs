using EmployeeApi.Data;
using EmployeeApi.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeApi.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class EmployeesController(EmployeeDbContext context) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Employee>>> GetEmployees()
    {
        return await context.Employees
            .AsNoTracking()
            .OrderBy(e => e.LastName)
            .ThenBy(e => e.FirstName)
            .ToListAsync();
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Employee>> GetEmployee(int id)
    {
        var employee = await context.Employees.FindAsync(id);
        return employee is null ? NotFound() : employee;
    }

    [HttpPost]
    public async Task<ActionResult<Employee>> CreateEmployee(Employee employee)
    {
        employee.Id = 0;
        employee.Version = Guid.NewGuid();
        if (await EmailInUse(employee.Email, null))
        {
            return Conflict(new { message = "An employee with this email already exists." });
        }

        context.Employees.Add(employee);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetEmployee), new { id = employee.Id }, employee);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateEmployee(int id, Employee employee)
    {
        if (id != employee.Id)
        {
            return BadRequest(new { message = "Route id does not match employee id." });
        }

        var existing = await context.Employees.FindAsync(id);
        if (existing is null)
        {
            return NotFound();
        }

        if (await EmailInUse(employee.Email, id))
        {
            return Conflict(new { message = "An employee with this email already exists." });
        }

        var entry = context.Entry(existing);
        entry.CurrentValues.SetValues(employee);
        entry.Property(e => e.Version).OriginalValue = employee.Version;
        existing.Version = Guid.NewGuid();

        try
        {
            await context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            return Conflict(new { message = "This employee was changed by someone else. Reload and try again." });
        }

        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteEmployee(int id)
    {
        var employee = await context.Employees.FindAsync(id);
        if (employee is null)
        {
            return NotFound();
        }

        context.Employees.Remove(employee);
        await context.SaveChangesAsync();
        return NoContent();
    }

    private Task<bool> EmailInUse(string email, int? excludeId) =>
        context.Employees.AnyAsync(e => e.Email == email && e.Id != excludeId);
}
