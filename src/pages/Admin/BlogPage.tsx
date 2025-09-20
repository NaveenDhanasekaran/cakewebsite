import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-hot-toast';

interface BlogForm {
  id?: number;
  title: string;
  slug: string;
  content: string;
  tags: string[];
  featured_image: string;
  is_published: boolean;
}

export const BlogPage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<BlogForm | null>(null);

  const token = useMemo(() => localStorage.getItem('admin_token') || '', []);

  const load = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/blog-posts', { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed to load blog posts');
      const data = await res.json();
      setItems(data);
    } catch (e: any) {
      toast.error(e?.message || 'Load failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => setEditing({ title: '', slug: '', content: '', tags: [], featured_image: '', is_published: false });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!editing) return;
      const payload = { ...editing };
      const method = editing.id ? 'PUT' : 'POST';
      const url = editing.id ? `/api/admin/blog-posts/${editing.id}` : '/api/admin/blog-posts';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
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
    if (!confirm('Delete blog post?')) return;
    try {
      const res = await fetch(`/api/admin/blog-posts/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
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
        <h2 className="text-2xl font-bold">Blog Posts</h2>
        <button onClick={resetForm} className="bg-black text-white px-4 py-2 rounded-lg">New Post</button>
      </div>

      {editing && (
        <form onSubmit={submit} className="bg-white p-4 rounded-lg shadow space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input className="border p-2 rounded" placeholder="Title" value={editing.title} onChange={e=>setEditing({...editing!, title: e.target.value})} />
            <input className="border p-2 rounded" placeholder="Slug" value={editing.slug} onChange={e=>setEditing({...editing!, slug: e.target.value})} />
          </div>
          <input className="border p-2 rounded w-full" placeholder="Featured image URL" value={editing.featured_image} onChange={e=>setEditing({...editing!, featured_image: e.target.value})} />
          <input className="border p-2 rounded w-full" placeholder="Tags (comma)" value={editing.tags.join(',')} onChange={e=>setEditing({...editing!, tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
          <textarea className="border p-2 rounded w-full min-h-[160px]" placeholder="Content" value={editing.content} onChange={e=>setEditing({...editing!, content: e.target.value})} />
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={editing.is_published} onChange={e=>setEditing({...editing!, is_published: e.target.checked})} />
            <span>Publish</span>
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
                <th className="text-left py-2 px-3">Published</th>
                <th className="text-left py-2 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((b:any)=> (
                <tr key={b.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-3">{b.title}</td>
                  <td className="py-2 px-3">{b.is_published ? 'Yes' : 'No'}</td>
                  <td className="py-2 px-3 flex gap-2">
                    <button className="px-3 py-1 border rounded" onClick={()=>setEditing({
                      id: b.id,
                      title: b.title,
                      slug: b.slug,
                      content: b.content,
                      tags: JSON.parse(b.tags || '[]'),
                      featured_image: b.featured_image || '',
                      is_published: !!b.is_published,
                    })}>Edit</button>
                    <button className="px-3 py-1 border rounded text-red-600" onClick={()=>remove(b.id)}>Delete</button>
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
