import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, Plus } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  return (
    <header style={{ 
      backgroundColor: 'var(--surface)', 
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 10,
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div className="container" style={{ 
        padding: '1rem 2rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            backgroundColor: 'var(--primary)',
            color: 'white',
            padding: '0.5rem',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Users size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>EMS</h1>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Employee Management</span>
          </div>
        </Link>
        
        <nav>
          {location.pathname !== '/employees/add' && (
            <Link to="/employees/add" className="btn btn-primary">
              <Plus size={18} />
              Add Employee
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
