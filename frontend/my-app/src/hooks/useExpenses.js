import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExpenseAPI } from '../services/api';

export default function useExpenses() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({ category: '', startDate: '', endDate: '' });

  const fetchList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;
      const data = await ExpenseAPI.list(params);
      setItems(data.expenses || []);
    } catch (e) {
      setError(e?.response?.data?.message || e.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const addExpense = async (payload) => {
    await ExpenseAPI.create(payload);
    await fetchList();
  };
  const updateExpense = async (id, payload) => {
    await ExpenseAPI.update(id, payload);
    await fetchList();
  };
  const deleteExpense = async (id) => {
    await ExpenseAPI.remove(id);
    await fetchList();
  };

  const total = useMemo(() => items.reduce((s, e) => s + (Number(e.amount) || 0), 0), [items]);
  const byCategory = useMemo(() => {
    return items.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + (Number(e.amount) || 0);
      return acc;
    }, {});
  }, [items]);

  return { items, loading, error, filters, setFilters, fetchList, addExpense, updateExpense, deleteExpense, total, byCategory };
}
