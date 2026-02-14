
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

interface AdminRecord {
  id: number;
  admin_id: string;
  status: 'active' | 'disabled';
  created_at: string;
}

const HiddenAdminManager: React.FC = () => {
  const [admins, setAdmins] = useState<AdminRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [newAdminId, setNewAdminId] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    checkAuthorization();
  }, []);

  const checkAuthorization = async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      navigate('/admin/login');
      return;
    }

    const userEmail = session.user.email;

    // Check if current user is in the authorized_admins list and active
    const { data, error: authError } = await supabase
      .from('authorized_admins')
      .select('*')
      .eq('admin_id', userEmail)
      .eq('status', 'active')
      .maybeSingle();

    if (authError || !data) {
      console.error('Unauthorized access attempt to hidden manager');
      setAuthorized(false);
      setLoading(false);
      return;
    }

    setAuthorized(true);
    fetchAdmins();
  };

  const fetchAdmins = async () => {
    const { data, error } = await supabase
      .from('authorized_admins')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setError('Failed to fetch admin list');
    } else {
      setAdmins(data || []);
    }
    setLoading(false);
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminId.trim()) return;
    
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      const { error: insertError } = await supabase
        .from('authorized_admins')
        .insert([{ admin_id: newAdminId.trim(), status: 'active' }]);

      if (insertError) throw insertError;

      setSuccess(`Admin ${newAdminId} added successfully`);
      setNewAdminId('');
      fetchAdmins();
    } catch (err: any) {
      setError(err.message || 'Failed to add admin');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleStatus = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'disabled' : 'active';
    const { error } = await supabase
      .from('authorized_admins')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      setError('Failed to update status');
    } else {
      fetchAdmins();
    }
  };

  const deleteAdmin = async (id: number, email: string) => {
    if (!window.confirm(`Are you sure you want to remove ${email}?`)) return;

    const { error } = await supabase
      .from('authorized_admins')
      .delete()
      .eq('id', id);

    if (error) {
      setError('Failed to delete admin');
    } else {
      setSuccess('Admin removed');
      fetchAdmins();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // Generic unauthorized view as requested
  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center">
          <h1 className="text-6xl font-black text-gray-200 mb-4">404</h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Page Not Found</p>
          <button 
            onClick={() => navigate('/')} 
            className="mt-8 text-gray-400 hover:text-gray-600 underline text-xs font-bold"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-8 font-mono">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 border-b border-black pb-4">
          <h1 className="text-2xl font-bold uppercase tracking-tighter">Internal Admin Identity Manager</h1>
          <p className="text-xs text-gray-500 mt-1">SECURE ACCESS ONLY - ACCESS LOGGED</p>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 text-xs border border-red-200">
            ERROR: {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 text-xs border border-green-200">
            SUCCESS: {success}
          </div>
        )}

        <section className="mb-12 bg-gray-50 p-6 border border-gray-200">
          <h2 className="text-sm font-bold mb-4 uppercase">Authorize New Admin</h2>
          <form onSubmit={handleAddAdmin} className="flex gap-4">
            <input 
              type="email" 
              required
              placeholder="Enter official email"
              value={newAdminId}
              onChange={(e) => setNewAdminId(e.target.value)}
              className="flex-grow border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-black"
            />
            <button 
              disabled={isSubmitting}
              className="bg-black text-white px-6 py-2 text-xs font-bold uppercase hover:bg-gray-800 disabled:opacity-50"
            >
              {isSubmitting ? 'Processing...' : 'Add Identifier'}
            </button>
          </form>
        </section>

        <section>
          <h2 className="text-sm font-bold mb-4 uppercase">Authorized Identifiers ({admins.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 text-[10px] font-bold uppercase text-gray-400">Admin Identifier</th>
                  <th className="py-3 text-[10px] font-bold uppercase text-gray-400">Status</th>
                  <th className="py-3 text-[10px] font-bold uppercase text-gray-400">Created</th>
                  <th className="py-3 text-[10px] font-bold uppercase text-gray-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 text-sm font-medium">{admin.admin_id}</td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded ${
                        admin.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {admin.status}
                      </span>
                    </td>
                    <td className="py-4 text-[10px] text-gray-400">
                      {new Date(admin.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-4 text-right space-x-4">
                      <button 
                        onClick={() => toggleStatus(admin.id, admin.status)}
                        className="text-[10px] font-bold uppercase hover:underline text-blue-600"
                      >
                        {admin.status === 'active' ? 'Disable' : 'Enable'}
                      </button>
                      <button 
                        onClick={() => deleteAdmin(admin.id, admin.admin_id)}
                        className="text-[10px] font-bold uppercase hover:underline text-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        
        <footer className="mt-20 pt-8 border-t border-gray-100 text-center">
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">End of Directory</p>
        </footer>
      </div>
    </div>
  );
};

export default HiddenAdminManager;
