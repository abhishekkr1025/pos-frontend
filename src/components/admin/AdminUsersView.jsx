import React, { useState, useEffect } from 'react';
import authService from '../../services/authService';
import branchService from '../../services/branchService';

const AdminUsersView = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteUser, setConfirmDeleteUser] = useState(null);

  const [branches, setBranches] = useState([]);
  const [loadingBranches, setLoadingBranches] = useState(false);

  // ✅ read restaurantId once from the stored current user
  const currentUser = authService.getUser();
  const currentRestaurantId = currentUser?.restaurantId;

  const [form, setForm] = useState({
    name: '',
    username: '',
    password: '',
    role: 'CASHIER',
    branchId: '',
  });

  useEffect(() => {
    fetchUsers();
    if (currentRestaurantId) {
      fetchBranches(currentRestaurantId);
    }
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const result = await authService.getAllUsers();
    if (result.success) setUsers(result.data);
    else setError(result.error);
    setLoading(false);
  };

  const fetchBranches = async (restaurantId) => {
    setLoadingBranches(true);
    const result = await branchService.getBranchesByRestaurant(restaurantId);
    if (result.success) setBranches(result.data);
    setLoadingBranches(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleOpenAdd = () => {
    setEditingUser(null);
    setForm({ name: '', username: '', password: '', role: 'CASHIER', branchId: '' });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setForm({
      name: user.name ?? '',
      username: user.username ?? '',
      password: '',
      role: user.role,
      branchId: user.branchId ?? '',
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);

    if (editingUser) {
      const result = await authService.updateUser(editingUser.id, {
        name: form.name,
        username: form.username,
        role: form.role,
        restaurantId: Number(currentRestaurantId),
        branchId: Number(form.branchId),
        active: editingUser.active,
      });

      if (result.success) {
        setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? result.data : u)));
        setIsModalOpen(false);
      } else {
        setFormError(result.error);
      }
    } else {
      const result = await authService.createUser({
        name: form.name,
        username: form.username,
        password: form.password,
        role: form.role,
        restaurantId: Number(currentRestaurantId),
        branchId: Number(form.branchId),
      });

      if (result.success) {
        setUsers((prev) => [...prev, result.data]);
        setIsModalOpen(false);
      } else {
        setFormError(result.error);
      }
    }

    setSaving(false);
  };

  const handleDeleteConfirm = async () => {
    if (!confirmDeleteUser) return;
    setDeletingId(confirmDeleteUser.id);
    const result = await authService.deleteUser(confirmDeleteUser.id);
    if (result.success) {
      setUsers((prev) => prev.filter((u) => u.id !== confirmDeleteUser.id));
    } else {
      setError(result.error);
    }
    setDeletingId(null);
    setConfirmDeleteUser(null);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">User Management</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">Manage user access and team roles.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 app-motion"
        >
          Add User
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800">
            <tr>
              <th className="text-left px-4 py-3 text-slate-600 dark:text-slate-300">Name</th>
              <th className="text-left px-4 py-3 text-slate-600 dark:text-slate-300">Username</th>
              <th className="text-left px-4 py-3 text-slate-600 dark:text-slate-300">Role</th>
              <th className="text-left px-4 py-3 text-slate-600 dark:text-slate-300">Branch</th>
              <th className="text-left px-4 py-3 text-slate-600 dark:text-slate-300">Status</th>
              <th className="text-left px-4 py-3 text-slate-600 dark:text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-slate-500">Loading users…</td>
              </tr>
            )}
            {error && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-red-500">{error}</td>
              </tr>
            )}
            {!loading && !error && users.map((user) => (
              <tr key={user.id} className="border-t border-slate-200 dark:border-slate-700">
                <td className="px-4 py-3 text-slate-800 dark:text-slate-100">{user.name ?? '—'}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{user.username ?? '—'}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{user.branchName ?? '—'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    user.active
                      ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}>
                    {user.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEdit(user)}
                      className="text-xs px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setConfirmDeleteUser(user)}
                      disabled={deletingId === user.id}
                      className="text-xs px-3 py-1 rounded-lg border border-red-200 dark:border-red-800 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50"
                    >
                      {deletingId === user.id ? 'Deleting…' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-6">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
              {editingUser ? 'Edit User' : 'Add User'}
            </h2>

            {formError && (
              <div className="mb-4 px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
                {formError}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                placeholder="Full name"
                required
              />
              <input
                name="username"
                value={form.username}
                onChange={handleFormChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                placeholder="Username"
                required
              />
              {!editingUser && (
                <input
                  name="password"
                  value={form.password}
                  onChange={handleFormChange}
                  type="password"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  placeholder="Password"
                  required
                />
              )}
              <select
                name="role"
                value={form.role}
                onChange={handleFormChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="ADMIN">ADMIN</option>
                <option value="CASHIER">CASHIER</option>
                <option value="KITCHEN">KITCHEN</option>
              </select>

              {/* ✅ Branches pre-loaded from current user's restaurantId — no restaurant picker needed */}
              <select
                name="branchId"
                value={form.branchId}
                onChange={handleFormChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 disabled:opacity-50"
                required
                disabled={loadingBranches}
              >
                <option value="">
                  {loadingBranches ? 'Loading branches…' : 'Select Branch'}
                </option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 app-motion disabled:opacity-50"
                  disabled={saving}
                >
                  {saving ? 'Saving…' : editingUser ? 'Update User' : 'Save User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-6">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">Delete User</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              Are you sure you want to delete{' '}
              <span className="font-medium text-slate-800 dark:text-slate-100">{confirmDeleteUser.name}</span>?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirmDeleteUser(null)}
                className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm"
                disabled={!!deletingId}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 text-sm disabled:opacity-50"
                disabled={!!deletingId}
              >
                {deletingId ? 'Deleting…' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsersView;