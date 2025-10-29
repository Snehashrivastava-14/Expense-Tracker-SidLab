import { useEffect, useState } from 'react';

export default function ExpenseForm({ initial, onSubmit, onCancel }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || '');
      setAmount(initial.amount != null ? String(initial.amount) : '');
      setCategory(initial.category || '');
      setDate(initial.date ? new Date(initial.date).toISOString().slice(0, 10) : '');
      setNotes(initial.notes || '');
    }
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      amount: Number(amount),
      category,
      date: new Date(date),
      notes,
    });
  };

  return (
    <form onSubmit={submit} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 space-y-6 transform transition-all duration-300 hover:scale-[1.01]">
      <div className="grid gap-2">
        <label className="text-sm font-medium text-gray-700">Title</label>
        <input 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/50
                   focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent 
                   transition-all duration-200"
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
          placeholder="Enter expense title"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Amount</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
            <input 
              type="number" 
              min="0" 
              step="0.01" 
              className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-200 bg-white/50
                       focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent 
                       transition-all duration-200"
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              required 
              placeholder="0.00"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Category</label>
          <input 
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/50
                     focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent 
                     transition-all duration-200"
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            required 
            placeholder="e.g., Food, Transport"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Date</label>
        <input 
          type="date" 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/50
                   focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent 
                   transition-all duration-200"
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
          required 
        />
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Notes</label>
        <textarea 
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/50
                   focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent 
                   transition-all duration-200 min-h-[100px] resize-vertical"
          value={notes} 
          onChange={(e) => setNotes(e.target.value)} 
          placeholder="Add any additional notes here..."
        />
      </div>
      
      <div className="flex gap-3 pt-2">
        <button 
          type="submit" 
          className="flex-1 px-6 py-3 bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-lg
                   font-medium shadow-md hover:shadow-lg transform transition-all duration-200 
                   hover:scale-[1.02] active:scale-[0.98]"
        >
          {initial ? 'Update' : 'Add'} Expense
        </button>
        {onCancel && (
          <button 
            type="button" 
            className="px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 
                     active:scale-[0.98] transition-all duration-200 text-gray-700"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
