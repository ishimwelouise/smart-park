import { useState, useEffect } from "react";
import { salaryAPI } from "../utils/api";

function Salary() {
  const [formData, setFormData] = useState({
    employeeNumber: '',
    grossSalary: '',
    totalDeduction: '',
    month: ''
  });
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSalaries();
  }, []);

  const fetchSalaries = async () => {
    try {
      const response = await salaryAPI.getAll();
      setSalaries(response.data);
    } catch (error) {
      alert('Error fetching salaries');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = {
        ...formData,
        grossSalary: Number(formData.grossSalary),
        totalDeduction: Number(formData.totalDeduction),
        netSalary: Number(formData.grossSalary) - Number(formData.totalDeduction)
      };
      if (editingId) {
        await salaryAPI.update(editingId, data);
        setEditingId(null);
      } else {
        await salaryAPI.create(data);
      }
      fetchSalaries();
      setFormData({ employeeNumber: '', grossSalary: '', totalDeduction: '', month: '' });
      alert(editingId ? 'Salary updated!' : 'Salary saved!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error');
    }
    setLoading(false);
  };

  const handleEdit = (salary) => {
    setFormData({
      employeeNumber: salary.employeeNumber,
      grossSalary: salary.grossSalary,
      totalDeduction: salary.totalDeduction,
      month: salary.month
    });
    setEditingId(salary._id);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this salary?')) return;
    try {
      await salaryAPI.delete(id);
      fetchSalaries();
    } catch (error) {
      alert('Error deleting');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-12 text-center">Salary Management</h1>

        {/* Form */}
        <div className="bg-white shadow-xl rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">{editingId ? 'Edit Salary' : 'Add New Salary'}</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Employee Number/ID *</label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.employeeNumber}
                onChange={(e) => setFormData({ ...formData, employeeNumber: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Month (YYYY-MM) *</label>
              <input
                type="month"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.month}
                onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gross Salary *</label>
              <input
                type="number"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                value={formData.grossSalary}
                onChange={(e) => setFormData({ ...formData, grossSalary: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Deduction *</label>
              <input
                type="number"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                value={formData.totalDeduction}
                onChange={(e) => setFormData({ ...formData, totalDeduction: e.target.value })}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Net Salary</label>
              <input
                type="number"
                className="w-full p-3 bg-green-50 border border-green-200 rounded-lg"
                value={Number(formData.grossSalary) - Number(formData.totalDeduction) || 0}
                readOnly
              />
            </div>
          </form>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-8 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Saving...' : (editingId ? 'Update Salary' : 'Save Salary')}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData({ employeeNumber: '', grossSalary: '', totalDeduction: '', month: '' });
              }}
              className="w-full mt-3 bg-gray-500 text-white py-3 rounded-lg font-medium hover:bg-gray-600 transition"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* Table */}
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-900">Salaries List</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Gross</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Deduction</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Net</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {salaries.map((salary) => (
                  <tr key={salary._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{salary.employeeNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{salary.month}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{salary.grossSalary.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{salary.totalDeduction.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600 text-right">{salary.netSalary.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(salary)}
                        className="text-indigo-600 hover:text-indigo-900 mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(salary._id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Salary;
