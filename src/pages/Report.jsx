import { useState, useEffect } from "react";
import { reportAPI } from "../utils/api";

function Report() {
  const [reports, setReports] = useState([]);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [loading, setLoading] = useState(false);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const response = await reportAPI.monthly(month);
      setReports(response.data);
    } catch (error) {
      alert('Error fetching reports');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const downloadCSV = () => {
    const csv = [
      ['FirstName', 'LastName', 'Position', 'Department', 'Net Salary'],
      ...reports.map(r => [r.firstName, r.lastName, r.position, r.department, r.netSalary])
    ].map(row => row.join(',')).join('\\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payroll_${month}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 text-center">Monthly Payroll Report</h1>
        <p className="text-xl text-gray-600 mb-12 text-center">SmartPark EPMS</p>

        <div className="bg-white shadow-xl rounded-2xl p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-8">
            <label className="text-lg font-medium text-gray-700">
              Select Month:
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="ml-2 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </label>
            <button
              onClick={fetchReports}
              disabled={loading}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Generate Report'}
            </button>
            <button
              onClick={downloadCSV}
              disabled={reports.length === 0}
              className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition disabled:opacity-50"
            >
              Download CSV
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-lg text-gray-600">Generating report...</p>
            </div>
          ) : reports.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No payroll data</h3>
              <p className="text-lg text-gray-600 mb-8">Generate report or add salary records first</p>
            </div>
          ) : (
            <div className="overflow-hidden shadow-lg rounded-xl">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-blue-600 to-purple-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">First Name</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Last Name</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Position</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Department</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-white uppercase tracking-wider">Net Salary (RWF)</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {reports.map((report, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-5 whitespace-nowrap text-sm font-medium text-gray-900">{report.firstName}</td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-700">{report.lastName}</td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-700">{report.position}</td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {report.department}
                        </span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-sm font-bold text-green-600 text-right">
                        {report.netSalary.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Total Employees: <span className="font-bold text-gray-900">{reports.length}</span></p>
                  </div>
                  <button
                    onClick={downloadCSV}
                    className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition"
                  >
                    📥 Export CSV
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Report;
