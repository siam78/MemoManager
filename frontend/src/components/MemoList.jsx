import React from 'react'

export default function MemoList({ memos, onDelete, onUpdate }){
  if(!memos.length) return <p className="text-center">No memos yet.</p>
  return (
    <div className="space-y-4">
      {memos.map(m => (
        <div key={m._id} className="bg-white p-4 rounded shadow">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{m.title}</h3>
              <p className="text-sm text-gray-600">{new Date(m.createdAt).toLocaleString()}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>onUpdate(m._id, { pinned: !m.pinned })} className="px-2 py-1 border rounded text-sm">{m.pinned ? 'Unpin' : 'Pin'}</button>
              <button onClick={()=>onDelete(m._id)} className="px-2 py-1 border rounded text-sm text-red-600">Delete</button>
            </div>
          </div>
          {m.content && <p className="mt-2">{m.content}</p>}
        </div>
      ))}
    </div>
  )
}
