import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import EmployeeForm from '../components/EmployeeForm';
import { getEmployeeById } from '../services/api';

const EmployeeFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(isEditing);

  useEffect(() => {
    if (isEditing) {
      const fetchEmployee = async () => {
        const employee = await getEmployeeById(id);
        if (employee) {
          // Format date for the input field 'YYYY-MM-DD' if it exists
          if (employee.dateOfJoining) {
            employee.dateOfJoining = employee.dateOfJoining.split('T')[0];
          }
          setInitialData(employee);
        } else {
          // Handle case where employee is not found
          navigate('/employees');
        }
        setLoading(false);
      };
      fetchEmployee();
    }
  }, [id, navigate, isEditing]);

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '3rem' }}>
      <div style={{ margin: '2rem 0' }}>
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-outline"
          style={{ marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <ArrowLeft size={16} />
          Back to Directory
        </button>
        
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>
          {isEditing ? 'Edit Employee Details' : 'Add New Employee'}
        </h2>
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
          {isEditing 
            ? 'Update the information for the selected employee below.' 
            : 'Fill in the form below to create a new employee record.'}
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
          <div className="animate-spin" style={{ width: '32px', height: '32px', border: '3px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%' }} />
        </div>
      ) : (
        <EmployeeForm initialData={initialData} />
      )}
    </div>
  );
};

export default EmployeeFormPage;
