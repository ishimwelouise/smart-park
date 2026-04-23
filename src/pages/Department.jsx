import { useState } from "react";
import { departmentAPI } from "../utils/api";

function Department() {
  const [formData, setFormData] = useState({
    departmentCode: '',
    departmentName: '',
    grossSalary: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await departmentAPI.create({
        ...formData,
        grossSalary: Number(formData.grossSalary)
      });
      setSuccess('Department saved successfully!');
      setFormData({ departmentCode: '', departmentName: '', grossSalary: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving department');
    }
    setLoading(false);
  };

  const sampleDepartments = [
    { code: 'CW', name: 'Carwash', salary: 300000 },
    { code: 'ST', name: 'Stock', salary: 200000 },
    { code: 'MC', name: 'Mechanic', salary: 450000 },
    { code: 'ADMS', name: 'Administration Staff', salary: 600000 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Add New Department</h1>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <form onSubmit={handleSubmit}>
              {success && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  {success}
                </div>
              )}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department Code *</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.departmentCode}
                    onChange={(e) => setFormData({ ...formData, departmentCode: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department Name *</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.departmentName}
                    onChange={(e) => setFormData({ ...formData, departmentName: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gross Salary (RWF) *</label>
                  <input
                    type="number"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.grossSalary}
                    onChange={(e) => setFormData({ ...formData, grossSalary: e.target.value })}
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-8 bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Department'}
              </button>
            </form>
          </div>

          {/* Sample Data */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Sample Departments</h2>
            <div className="space-y-3">
              {sampleDepartments.map((dept, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                  <div className="font-semibold text-gray-900">{dept.name}</div>
                  <div className="text-sm text-gray-600">Code: <span className="font-mono">{dept.code}</span></div>
                  <div className="text-sm text-gray-600">Gross Salary: {dept.salary.toLocaleString()} RWF</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Department;
