import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Edit2, Trash2, LayoutGrid, List, Download } from 'lucide-react';
import { getEmployees, deleteEmployee } from '../services/api';
import DeleteDialog from '../components/DeleteDialog';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'

  // Delete Dialog State
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (employeeToDelete) {
      const success = await deleteEmployee(employeeToDelete.id);
      if (success) {
        setEmployees(prev => prev.filter(emp => emp.id !== employeeToDelete.id));
      }
      setIsDeleteDialogOpen(false);
      setEmployeeToDelete(null);
    }
  };

  const handleExportCSV = () => {
    if (filteredEmployees.length === 0) return;
    
    const headers = ['Employee ID', 'Name', 'Email', 'Phone', 'Department', 'Designation', 'Salary', 'Date of Joining'];
    const csvRows = [
      headers.join(','),
      ...filteredEmployees.map(emp => [
        emp.employeeId,
        `"${emp.name}"`,
        emp.email,
        emp.phone,
        emp.department,
        `"${emp.designation}"`,
        emp.salary,
        new Date(emp.dateOfJoining).toISOString().split('T')[0]
      ].join(','))
    ];

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "employee_directory.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Extract unique departments for the filter dropdown
  const departments = useMemo(() => {
    const deps = new Set(employees.map(emp => emp.department));
    return Array.from(deps).filter(Boolean);
  }, [employees]);

  // Apply search and filter
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch =
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment = departmentFilter ? emp.department === departmentFilter : true;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, searchTerm, departmentFilter]);

  return (
    <div style={{ paddingBottom: '3rem' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        margin: '2rem 0',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Team Directory</h2>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search by name, ID or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.5rem', width: '300px' }}
            />
          </div>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18} style={{ color: 'var(--text-muted)' }} />
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="form-input"
              style={{ padding: '0.5rem 1rem', width: 'auto' }}
            >
              <option value="">All Departments</option>
              {departments.map(dep => (
                <option key={dep} value={dep}>{dep}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              onClick={handleExportCSV}
              className="btn btn-outline"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
              title="Export to CSV"
            >
              <Download size={18} />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Export</span>
            </button>

            <div style={{ display: 'flex', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: '0.5rem',
                backgroundColor: viewMode === 'table' ? 'var(--background)' : 'transparent',
                color: viewMode === 'table' ? 'var(--primary)' : 'var(--text-muted)'
              }}
            >
              <List size={20} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '0.5rem',
                backgroundColor: viewMode === 'grid' ? 'var(--background)' : 'transparent',
                color: viewMode === 'grid' ? 'var(--primary)' : 'var(--text-muted)'
              }}
            >
              <LayoutGrid size={20} />
            </button>
          </div>
          </div>
        </div>
      </div>

      {filteredEmployees.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', backgroundColor: '#EEF2FF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'var(--primary)' }}>
            <Search size={32} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>No employees found</h3>
          <p style={{ color: 'var(--text-muted)' }}>We couldn't find anyone matching your search criteria.</p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="table-container animate-fade-in">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee Info</th>
                <th>Contact</th>
                <th>Role & Dept</th>
                <th>Salary</th>
                <th>Date of Joining</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id}>
                  <td>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{emp.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{emp.employeeId}</div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <div>{emp.email}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{emp.phone}</div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <div style={{ fontWeight: 500 }}>{emp.designation}</div>
                      <div className="badge" style={{ marginTop: '0.5rem' }}>{emp.department}</div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 500 }}>${Number(emp.salary).toLocaleString()}</div>
                  </td>
                  <td>
                    <div style={{ color: 'var(--text-muted)' }}>
                      {new Date(emp.dateOfJoining).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <Link to={`/employees/edit/${emp.id}`} className="btn-icon" style={{ color: 'var(--primary)', backgroundColor: '#EEF2FF' }}>
                        <Edit2 size={16} />
                      </Link>
                      <button onClick={() => handleDeleteClick(emp)} className="btn-icon" style={{ color: 'var(--danger)', backgroundColor: '#FEE2E2' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card-grid animate-fade-in">
          {filteredEmployees.map(emp => (
            <div key={emp.id} className="employee-card">
              <div className="card-header">
                <div>
                  <div className="card-title">{emp.name}</div>
                  <div className="card-subtitle">{emp.employeeId}</div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link to={`/employees/edit/${emp.id}`} className="btn-icon" style={{ color: 'var(--primary)' }}>
                    <Edit2 size={16} />
                  </Link>
                  <button onClick={() => handleDeleteClick(emp)} className="btn-icon" style={{ color: 'var(--danger)' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div style={{ marginTop: '1rem', flex: 1 }}>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Role</div>
                  <div style={{ fontWeight: 500 }}>{emp.designation}</div>
                  <div className="badge" style={{ marginTop: '0.25rem' }}>{emp.department}</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Contact</div>
                    <div style={{ fontSize: '0.875rem' }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }} title={emp.email}>{emp.email}</div>
                      <div>{emp.phone}</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Salary</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>${Number(emp.salary).toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Joined: {new Date(emp.dateOfJoining).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
          ))}
        </div>
      )}

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        employeeName={employeeToDelete?.name}
      />
    </div>
  );
};

export default Dashboard;
