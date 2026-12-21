'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

import type { CurrentUser } from '@pundit/contracts';

import {
  getActiveSession,
  PROFILE_UPDATED_EVENT,
  updateMyProfile,
  uploadProfileAvatar,
} from '@/features/auth';
import { ApiRequestError } from '@/lib/api';

export default function ProfileSettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [fullName, setFullName] = useState('');
  const [loadError, setLoadError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    let active = true;

    getActiveSession()
      .then((session) => {
        if (!active) return;
        if (!session) {
          router.replace('/login');
          return;
        }
        setUser(session);
        setFullName(session.fullName);
      })
      .catch(() => {
        if (active) setLoadError('Could not load your profile. Please refresh the page.');
      });

    return () => {
      active = false;
    };
  }, [router]);

  async function handleAvatarUpload() {
    if (!selectedFile) return;

    setError('');
    setMessage('');
    setIsUploading(true);

    try {
      const updated = await uploadProfileAvatar(selectedFile);
      setUser(updated);
      window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT));
      setSelectedFile(null);
      setMessage('Profile photo updated successfully.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not upload profile photo.');
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (fullName.trim().length < 2) {
      setError('Name must contain at least 2 characters.');
      return;
    }

    setIsSaving(true);
    try {
      const updated = await updateMyProfile({ fullName: fullName.trim() });
      setUser(updated);
      window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT));
      setFullName(updated.fullName);
      setMessage('Profile updated successfully.');
    } catch (cause) {
      setError(
        cause instanceof ApiRequestError
          ? cause.message
          : 'Could not update your profile. Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (!user) {
    return (
      <div
        role={loadError ? 'alert' : 'status'}
        className="text-muted-foreground mx-auto max-w-3xl px-5 py-20 text-sm"
      >
        {loadError || 'Loading profile...'}
      </div>
    );
  }

  const initials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-12 sm:py-16">
      <div className="mb-8">
        <p className="text-primary text-sm font-semibold tracking-wide">ACCOUNT</p>
        <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">Profile & Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your personal information and account details.
        </p>
      </div>

      <div className="bg-card border-border rounded-3xl border p-6 shadow-sm sm:p-8">
        <div className="border-border flex items-center gap-4 border-b pb-6">
          <div className="bg-primary text-primary-foreground flex size-16 items-center justify-center rounded-full text-xl font-semibold">
            {user.avatarUrl ? (
              <Image
                src={user.avatarUrl}
                alt="Profile photo"
                width={64}
                height={64}
                unoptimized
                className="size-16 rounded-full object-cover"
              />
            ) : (
              initials || 'U'
            )}
          </div>
          <div className="min-w-0">
            <h2 className="truncate font-semibold">{user.fullName}</h2>
            <p className="text-muted-foreground truncate text-sm">{user.email}</p>
            <p className="text-primary mt-1 text-xs font-medium">
              {user.isSuperAdmin
                ? 'Super Admin'
                : user.roles.map((role) => role.name).join(', ') || 'Student'}
            </p>
          </div>
        </div>

        <div className="border-border border-b py-6">
          <label htmlFor="avatarFile" className="mb-2 block text-sm font-medium">
            Profile photo
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              key={user.avatarUrl}
              id="avatarFile"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
              className="file:bg-muted block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:px-4 file:py-2 file:text-sm"
            />
            <button
              type="button"
              onClick={() => void handleAvatarUpload()}
              disabled={!selectedFile || isUploading}
              className="bg-primary text-primary-foreground shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold disabled:opacity-50"
            >
              {isUploading ? 'Uploading...' : 'Upload photo'}
            </button>
          </div>
          <p className="text-muted-foreground mt-2 text-xs">JPG, PNG or WebP · Maximum 5 MB</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 pt-6">
          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-medium">
              Full name
            </label>
            <input
              id="fullName"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              minLength={2}
              maxLength={100}
              required
              className="bg-background border-border focus:border-primary w-full rounded-xl border px-4 py-3 text-sm outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              value={user.email}
              readOnly
              className="bg-muted text-muted-foreground border-border w-full rounded-xl border px-4 py-3 text-sm"
            />
            <p className="text-muted-foreground mt-1 text-xs">
              Email address cannot be changed here.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-sm font-medium">Roll number</p>
              <p className="text-muted-foreground text-sm">{user.rollNumber || 'Not provided'}</p>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium">Account status</p>
              <p className="text-muted-foreground text-sm">{user.status}</p>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-destructive text-sm">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="text-sm text-green-600">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSaving || fullName.trim() === user.fullName}
            className="bg-primary text-primary-foreground rounded-full px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </div>

      <div className="bg-card border-border mt-6 rounded-3xl border p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold">Security</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          To change your password, log out and choose “Forgot password?” on the login page.
        </p>
      </div>
    </div>
  );
}
