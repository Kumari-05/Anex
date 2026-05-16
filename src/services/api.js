const API_URL = 'http://localhost:5000/api/employees';

export const getEmployees = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('Error fetching employees:', error);
    return [];
  }
};

export const getEmployeeById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching employee with id ${id}:`, error);
    return null;
  }
};

export const saveEmployee = async (employeeData) => {
  try {
    const isUpdate = Boolean(employeeData.id);
    const url = isUpdate ? `${API_URL}/${employeeData.id}` : API_URL;
    const method = isUpdate ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(employeeData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error saving employee');
    }

    return await response.json();
  } catch (error) {
    console.error('Error saving employee:', error);
    throw error;
  }
};

export const deleteEmployee = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) throw new Error('Error deleting employee');
    return true;
  } catch (error) {
    console.error(`Error deleting employee with id ${id}:`, error);
    return false;
  }
};
