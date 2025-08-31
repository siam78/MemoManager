import React, { useEffect, useState } from 'react'
import MemoForm from './components/MemoForm'
import MemoList from './components/MemoList'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App(){
  const [memos, setMemos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMemos = async () => {
    try {
      const res = await axios.get(`${API}/memos`);
      setMemos(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchMemos(); }, []);

  const addMemo = async (memo) => {
    const res = await axios.post(`${API}/memos`, memo);
    setMemos(prev => [res.data, ...prev]);
  };

  const deleteMemo = async (id) => {
    await axios.delete(`${API}/memos/${id}`);
    setMemos(prev => prev.filter(m => m._id !== id));
  };

  const updateMemo = async (id, updates) => {
    const res = await axios.put(`${API}/memos/${id}`, updates);
    setMemos(prev => prev.map(m => m._id === id ? res.data : m));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Memo Manager</h1>
        <MemoForm onAdd={addMemo} />
        {loading ? <p>Loading...</p> : <MemoList memos={memos} onDelete={deleteMemo} onUpdate={updateMemo} />}
      </div>
    </div>
  )
}
