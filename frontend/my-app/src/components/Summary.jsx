import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#f43f5e'];

export default function Summary({ total, byCategory }) {
  const data = Object.entries(byCategory || {}).map(([name, value]) => ({ name, value }));
  return (
    <section className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {/* Total Expenses Card */}
      <div className="bg-gradient-to-br from-violet-600 to-blue-600 rounded-2xl p-6 text-white shadow-lg transform transition-all duration-200 hover:scale-105">
        <h3 className="text-lg font-semibold text-white/90 mb-2">Total Expenses</h3>
        <div className="flex items-baseline space-x-2">
          <span className="text-4xl font-bold">₹</span>
          <span className="text-5xl font-bold">{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* Category Distribution */}
      <div className="md:col-span-2 bg-white rounded-2xl p-6 shadow-lg min-h-[300px]">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Expense Distribution</h3>
        {data.length ? (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={60}
                    paddingAngle={5}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Category List */}
            <div className="flex flex-col justify-center">
              <div className="space-y-3">
                {data.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      ₹{item.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-500">
            No expenses recorded yet
          </div>
        )}
      </div>
    </section>
  );
}
