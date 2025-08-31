import React, { useState } from 'react'

export default function MemoForm({ onAdd }){
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if(!title.trim()) return;
    onAdd({ title, content });
    setTitle(''); setContent('');
  }

  return (
    <form onSubmit={submit} className="mb-6 bg-white p-4 rounded shadow">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full mb-2 p-2 border rounded" />
      <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Content" className="w-full mb-2 p-2 border rounded" />
      <div className="flex justify-end">
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Memo</button>
      </div>
    </form>
  )
}
