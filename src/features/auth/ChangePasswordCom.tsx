import { useContext, useState, type ChangeEvent, type FormEvent } from 'react';
import axios from 'axios';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../AuthContextValue';
import { ChangePasswordApi, type ChangePasswordPayload } from './ChangePasswordApi';

const strongPassword = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
type ChangePasswordForm = ChangePasswordPayload & { rePassword: string };

export default function ChangePasswordCom() {
  const [form, setForm] = useState<ChangePasswordForm>({ password: '', newPassword: '', rePassword: '' });
  const [validationError, setValidationError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: ChangePasswordApi,
    onSuccess: (response) => {
      const token = response?.data?.token ?? response?.token;
      if (typeof token === 'string') {
        localStorage.setItem('PersonToken', token);
        context?.setLogin(token);
      }
      setForm({ password: '', newPassword: '', rePassword: '' });
      setValidationError('');
      setSuccessMessage('Password changed successfully.');
    },
  });

  function updateField(event: ChangeEvent<HTMLInputElement>) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setSuccessMessage('');
    setValidationError('');
    mutation.reset();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError('');
    if (!form.password) return setValidationError('Enter your current password.');
    if (!strongPassword.test(form.newPassword)) return setValidationError('Use at least 8 characters with uppercase and lowercase letters, a number, and a special character.');
    if (form.newPassword !== form.rePassword) return setValidationError('The new passwords do not match.');
    if (form.password === form.newPassword) return setValidationError('Choose a new password different from your current password.');
    mutation.mutate({ password: form.password, newPassword: form.newPassword });
  }

  const apiError = mutation.error
    ? (axios.isAxiosError(mutation.error)
      ? mutation.error.response?.data?.message ?? mutation.error.message
      : mutation.error.message)
    : '';

  return <main className="mx-auto my-10 w-11/12 max-w-md rounded-lg bg-white p-6 shadow">
    <h1 className="mb-5 text-2xl font-semibold">Change password</h1>
    <form onSubmit={submit} className="flex flex-col gap-4">
      {([
        ['password', 'Current password'],
        ['newPassword', 'New password'],
        ['rePassword', 'Confirm new password'],
      ] as const).map(([name, label]) => <label key={name} className="flex flex-col gap-1 text-sm font-medium">
        {label}
        <input type="password" name={name} value={form[name]} onChange={updateField} autoComplete={name === 'password' ? 'current-password' : 'new-password'} className="rounded border border-gray-300 px-3 py-2" required />
      </label>)}
      {(validationError || apiError) && <p role="alert" className="text-sm text-red-600">{validationError || apiError}</p>}
      {successMessage && <p role="status" className="text-sm text-green-700">{successMessage}</p>}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => navigate('/feed')} className="rounded border px-4 py-2">Cancel</button>
        <button type="submit" disabled={mutation.isPending} className="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-60">{mutation.isPending ? 'Saving…' : 'Change password'}</button>
      </div>
    </form>
  </main>;
}
