import { useState } from 'react';
import useExpenses from '../hooks/useExpenses';
import Filters from '../components/Filters';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import Summary from '../components/Summary';

export default function Dashboard() {
  const { items, loading, error, filters, setFilters, addExpense, updateExpense, deleteExpense, total, byCategory } = useExpenses();
  const [editing, setEditing] = useState(null);

  const onCreate = async (payload) => {
    await addExpense(payload);
  };
  const onUpdate = async (payload) => {
    await updateExpense(editing._id, payload);
    setEditing(null);
  };

  return (
    <div className="h-full flex flex-col space-y-6 pb-8">
      {/* Header Section */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
            Financial Dashboard
          </h1>
          <Summary total={total} byCategory={byCategory} />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="flex-1 grid lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
        {/* Left Column - Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 sticky top-6">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-semibold text-gray-800">
                {editing ? 'Edit Expense' : 'Add New Expense'}
              </h2>
            </div>
            <div className="p-6">
              <ExpenseForm 
                initial={editing} 
                onSubmit={editing ? onUpdate : onCreate} 
                onCancel={() => setEditing(null)} 
              />
            </div>
          </div>
        </div>

        {/* Right Column - List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl font-semibold text-gray-800">Your Expenses</h2>
                <Filters value={filters} onChange={setFilters} />
              </div>
            </div>
            <div className="p-6">
              {loading && (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600"></div>
                </div>
              )}
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                  {error}
                </div>
              )}
              <ExpenseList items={items} onEdit={(e) => setEditing(e)} onDelete={deleteExpense} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
