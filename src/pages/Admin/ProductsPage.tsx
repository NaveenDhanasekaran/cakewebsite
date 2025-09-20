import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-hot-toast';

interface ProductForm {
  id?: number;
  title: string;
  slug: string;
  description: string;
  price_base: number;
  category: string;
  images: string[];
  dietary_tags: string[];
  is_featured: boolean;
}

export const ProductsPage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ProductForm | null>(null);

  const token = useMemo(() => localStorage.getItem('admin_token') || '', []);

  const load = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to load products');
      const data = await res.json();
      setItems(data);
    } catch (e: any) {
      toast.error(e?.message || 'Load failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => setEditing({
    title: '', slug: '', description: '', price_base: 0, category: '', images: [], dietary_tags: [], is_featured: false,
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!editing) return;
      const payload = {
        ...editing,
        images: editing.images,
        dietary_tags: editing.dietary_tags,
      };
      const method = editing.id ? 'PUT' : 'POST';
      const url = editing.id ? `/api/admin/products/${editing.id}` : '/api/admin/products';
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
    if (!confirm('Delete product?')) return;
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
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
        <h2 className="text-2xl font-bold">Products</h2>
        <button onClick={resetForm} className="bg-black text-white px-4 py-2 rounded-lg">New Product</button>
      </div>

      {editing && (
        <form onSubmit={submit} className="bg-white p-4 rounded-lg shadow space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input className="border p-2 rounded" placeholder="Title" value={editing.title} onChange={e=>setEditing({...editing!, title: e.target.value})} />
            <input className="border p-2 rounded" placeholder="Slug" value={editing.slug} onChange={e=>setEditing({...editing!, slug: e.target.value})} />
            <input className="border p-2 rounded" placeholder="Category" value={editing.category} onChange={e=>setEditing({...editing!, category: e.target.value})} />
            <input className="border p-2 rounded" placeholder="Price" type="number" value={editing.price_base} onChange={e=>setEditing({...editing!, price_base: Number(e.target.value)})} />
          </div>
          <textarea className="border p-2 rounded w-full" placeholder="Description" value={editing.description} onChange={e=>setEditing({...editing!, description: e.target.value})} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input className="border p-2 rounded" placeholder="Images (comma URLs)" value={editing.images.join(',')} onChange={e=>setEditing({...editing!, images: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
            <input className="border p-2 rounded" placeholder="Dietary tags (comma)" value={editing.dietary_tags.join(',')} onChange={e=>setEditing({...editing!, dietary_tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={editing.is_featured} onChange={e=>setEditing({...editing!, is_featured: e.target.checked})} />
            <span>Featured</span>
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
                <th className="text-left py-2 px-3">Category</th>
                <th className="text-left py-2 px-3">Price</th>
                <th className="text-left py-2 px-3">Featured</th>
                <th className="text-left py-2 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p:any)=> (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-3">{p.title}</td>
                  <td className="py-2 px-3">{p.category}</td>
                  <td className="py-2 px-3">₹{p.price_base}</td>
                  <td className="py-2 px-3">{p.is_featured ? 'Yes' : 'No'}</td>
                  <td className="py-2 px-3 flex gap-2">
                    <button className="px-3 py-1 border rounded" onClick={()=>setEditing({
                      id: p.id,
                      title: p.title,
                      slug: p.slug,
                      description: p.description,
                      price_base: p.price_base,
                      category: p.category,
                      images: JSON.parse(p.images || '[]'),
                      dietary_tags: JSON.parse(p.dietary_tags || '[]'),
                      is_featured: !!p.is_featured,
                    })}>Edit</button>
                    <button className="px-3 py-1 border rounded text-red-600" onClick={()=>remove(p.id)}>Delete</button>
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
