export default function Filters({ value, onChange }) {
  const set = (key, val) => onChange({ ...value, [key]: val });
  return (
    <div className="flex flex-wrap items-end gap-3 bg-white border rounded p-3">
      <div className="grid gap-1">
        <label className="text-xs text-gray-600">Category</label>
        <input className="border rounded px-3 py-2" value={value.category} onChange={(e) => set('category', e.target.value)} placeholder="e.g. Food" />
      </div>
      <div className="grid gap-1">
        <label className="text-xs text-gray-600">Start Date</label>
        <input type="date" className="border rounded px-3 py-2" value={value.startDate} onChange={(e) => set('startDate', e.target.value)} />
      </div>
      <div className="grid gap-1">
        <label className="text-xs text-gray-600">End Date</label>
        <input type="date" className="border rounded px-3 py-2" value={value.endDate} onChange={(e) => set('endDate', e.target.value)} />
      </div>
      <button type="button" className="ml-auto px-4 py-2 border rounded" onClick={() => onChange({ category: '', startDate: '', endDate: '' })}>Clear</button>
    </div>
  );
}
