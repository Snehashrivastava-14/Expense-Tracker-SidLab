export default function ExpenseList({ items, onEdit, onDelete }) {
  if (!items?.length) {
    return <p className="text-sm text-gray-500">No expenses found.</p>;
  }
  return (
    <div className="overflow-hidden">
      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No expenses found</p>
          <p className="text-gray-400 text-sm mt-2">Add your first expense using the form</p>
        </div>
      ) : (
        <ul className="divide-y divide-gray-100">
          {items.map((e) => (
            <li 
              key={e._id} 
              className="group p-4 sm:p-6 flex flex-wrap lg:flex-nowrap items-center gap-4 transition-all duration-200 hover:bg-gray-50/50"
            >
              {/* Date Column */}
              <div className="w-20 text-center">
                <div className="text-sm font-medium text-gray-900">
                  {new Date(e.date).toLocaleDateString('en-US', { month: 'short' })}
                </div>
                <div className="text-2xl font-bold text-gray-600">
                  {new Date(e.date).getDate()}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {e.title}
                  </h3>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-violet-100 text-violet-800">
                    {e.category}
                  </span>
                </div>
                {e.notes && (
                  <p className="mt-1 text-sm text-gray-500 truncate max-w-2xl">
                    {e.notes}
                  </p>
                )}
              </div>

              {/* Amount */}
              <div className="text-xl font-bold text-gray-900 w-32 text-right">
                ₹{e.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button 
                  onClick={() => onEdit(e)}
                  className="px-3 py-1.5 text-sm font-medium text-violet-600 bg-violet-50 rounded-lg
                           hover:bg-violet-100 hover:text-violet-700 transition-all duration-200
                           border border-violet-200 hover:shadow-sm"
                >
                  Edit
                </button>
                <button 
                  onClick={() => onDelete(e._id)}
                  className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg
                           hover:bg-red-100 hover:text-red-700 transition-all duration-200
                           border border-red-200 hover:shadow-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
