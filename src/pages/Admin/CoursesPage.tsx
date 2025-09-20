import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-hot-toast';

interface CourseForm {
  id?: number;
  title: string;
  syllabus: string[];
  price: number;
  schedule: { [k:string]: any };
  is_active: boolean;
}

export const CoursesPage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<CourseForm | null>(null);

  const token = useMemo(() => localStorage.getItem('admin_token') || '', []);

  const load = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/courses', { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed to load courses');
      const data = await res.json();
      setItems(data);
    } catch (e: any) {
      toast.error(e?.message || 'Load failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => setEditing({ title: '', syllabus: [], price: 0, schedule: {}, is_active: true });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!editing) return;
      const method = editing.id ? 'PUT' : 'POST';
      const url = editing.id ? `/api/admin/courses/${editing.id}` : '/api/admin/courses';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(editing),
      });
      if (!res.ok) throw new Error('Save failed');
      toast.success('Saved');
      setEditing(null);
      load();
    } catch (e: any) {
      toast.error(e?.message || 'Save failed');
    }
  };

  const remove = async (id: number) => {
    if (!confirm('Delete course?')) return;
    try {
      const res = await fetch(`/api/admin/courses/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Delete failed');
      toast.success('Deleted');
      load();
    } catch (e: any) {
      toast.error(e?.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Courses</h2>
        <button onClick={resetForm} className="bg-black text-white px-4 py-2 rounded-lg">New Course</button>
      </div>

      {editing && (
        <form onSubmit={submit} className="bg-white p-4 rounded-lg shadow space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input className="border p-2 rounded" placeholder="Title" value={editing.title} onChange={e=>setEditing({...editing!, title: e.target.value})} />
            <input className="border p-2 rounded" placeholder="Price" type="number" value={editing.price} onChange={e=>setEditing({...editing!, price: Number(e.target.value)})} />
          </div>
          <input className="border p-2 rounded w-full" placeholder="Syllabus (comma topics)" value={editing.syllabus.join(',')} onChange={e=>setEditing({...editing!, syllabus: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
          <input className="border p-2 rounded w-full" placeholder={'Schedule JSON (e.g., {"duration":"4 weeks"})'} value={JSON.stringify(editing.schedule)} onChange={e=>{
            try { setEditing({...editing!, schedule: JSON.parse(e.target.value || '{}')}); } catch { /* ignore */ }
          }} />
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={editing.is_active} onChange={e=>setEditing({...editing!, is_active: e.target.checked})} />
            <span>Active</span>
          </label>
          <div className="flex gap-2">
            <button type="submit" className="bg-black text-white px-4 py-2 rounded">Save</button>
            <button type="button" onClick={()=>setEditing(null)} className="px-4 py-2 border rounded">Cancel</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        {loading ? (
          <div className="p-4">Loading…</div>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-3">Title</th>
                <th className="text-left py-2 px-3">Price</th>
                <th className="text-left py-2 px-3">Active</th>
                <th className="text-left py-2 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((c:any)=> (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-3">{c.title}</td>
                  <td className="py-2 px-3">₹{c.price}</td>
                  <td className="py-2 px-3">{c.is_active ? 'Yes' : 'No'}</td>
                  <td className="py-2 px-3 flex gap-2">
                    <button className="px-3 py-1 border rounded" onClick={()=>setEditing({
                      id: c.id,
                      title: c.title,
                      syllabus: JSON.parse(c.syllabus || '[]'),
                      price: c.price,
                      schedule: JSON.parse(c.schedule || '{}'),
                      is_active: !!c.is_active,
                    })}>Edit</button>
                    <button className="px-3 py-1 border rounded text-red-600" onClick={()=>remove(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
