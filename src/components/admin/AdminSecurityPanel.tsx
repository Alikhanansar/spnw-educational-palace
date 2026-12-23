'use client';

import React, { useState } from 'react';
import { KeyRound, UserPlus, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { authService } from '@/services';
import { useAuth } from '@/context/AuthContext';

export default function AdminSecurityPanel() {
  const { admin } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMessage, setPwMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pwLoading, setPwLoading] = useState(false);

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<'admin' | 'super_admin'>('admin');
  const [regMessage, setRegMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [regLoading, setRegLoading] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwLoading(true);
    setPwMessage(null);
    try {
      await authService.changePassword({ currentPassword, newPassword });
      setPwMessage({ type: 'ok', text: 'Password updated successfully.' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPwMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to update password.',
      });
    } finally {
      setPwLoading(false);
    }
  };

  const handleRegisterAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegLoading(true);
    setRegMessage(null);
    try {
      const created = await authService.registerAdmin({
        name: regName.trim(),
        email: regEmail.trim(),
        password: regPassword,
        role: regRole,
      });
      setRegMessage({ type: 'ok', text: `Created ${created.role} account for ${created.email}.` });
      setRegName('');
      setRegEmail('');
      setRegPassword('');
    } catch (err) {
      setRegMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to create admin account.',
      });
    } finally {
      setRegLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <form
        onSubmit={handleChangePassword}
        className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs"
      >
        <div className="flex items-center gap-2 text-[#061D35]">
          <KeyRound className="w-5 h-5 text-[#D49B28]" />
          <h2 className="font-sans text-lg sm:text-xl font-bold tracking-[-0.01em]">Change Password</h2>
        </div>

        {pwMessage && (
          <div
            className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
              pwMessage.type === 'ok'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            {pwMessage.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{pwMessage.text}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Current Password</label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            New Password (min 8 chars)
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={pwLoading}
          className="px-5 py-2.5 rounded-xl bg-[#061D35] hover:bg-[#082746] text-white text-sm font-semibold cursor-pointer inline-flex items-center gap-2 disabled:opacity-60"
        >
          {pwLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>Update Password</span>
        </button>
      </form>

      {admin?.role === 'super_admin' && (
        <form
          onSubmit={handleRegisterAdmin}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs"
        >
          <div className="flex items-center gap-2 text-[#061D35]">
            <UserPlus className="w-5 h-5 text-[#D49B28]" />
            <h2 className="font-sans text-lg sm:text-xl font-bold tracking-[-0.01em]">Create Admin Account</h2>
          </div>

          {regMessage && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                regMessage.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              {regMessage.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{regMessage.text}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              required
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Role</label>
              <select
                value={regRole}
                onChange={(e) => setRegRole(e.target.value as 'admin' | 'super_admin')}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="admin">Admin</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={regLoading}
            className="px-5 py-2.5 rounded-xl bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] text-sm font-bold cursor-pointer inline-flex items-center gap-2 disabled:opacity-60"
          >
            {regLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Create Admin</span>
          </button>
        </form>
      )}
    </div>
  );
}
