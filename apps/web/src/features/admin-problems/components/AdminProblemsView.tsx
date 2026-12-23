'use client';

import { useEffect, useState } from 'react';
import { Button } from '@pundit/ui';

import { getActiveSession } from '@/features/auth';
import { describeApiError, getAllAdminProblems, type AdminProblem } from '@/features/problems';

import { BulkProblemUpload } from './BulkProblemUpload';
import { ProblemCreateForm } from './ProblemCreateForm';

export function AdminProblemsView() {
  const [problems, setProblems] = useState<AdminProblem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [canWrite, setCanWrite] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    async function loadProblems() {
      setLoading(true);
      setError('');

      try {
        const user = await getActiveSession();

        if (!user) {
          setError('Please log in to access admin problem management.');
          return;
        }

        const canRead = user.isSuperAdmin || user.permissions.includes('content:read');

        if (!canRead) {
          setError('You do not have permission to manage problems.');
          return;
        }

        setCanWrite(user.isSuperAdmin || user.permissions.includes('content:write'));

        setProblems(await getAllAdminProblems());
      } catch (loadError) {
        setError(describeApiError(loadError, 'Failed to load problems. Please try again.'));
      } finally {
        setLoading(false);
      }
    }

    void loadProblems();
  }, [refreshKey]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Problem Management</h1>

          <p className="text-muted-foreground mt-2 text-sm">
            Create and manage coding problems for the practice platform.
          </p>
        </div>

        {!showCreate && !showBulkUpload && canWrite && (
          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setSuccess('');
                setShowCreate(true);
              }}
            >
              Create Problem
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={() => {
                setSuccess('');
                setShowBulkUpload(true);
              }}
            >
              Bulk Upload Problems
            </Button>
          </div>
        )}
      </div>

      {success && (
        <div
          role="status"
          className="border-primary/20 bg-primary/5 text-primary mb-6 rounded-lg border p-4 text-sm"
        >
          {success}
        </div>
      )}

      {showCreate ? (
        <ProblemCreateForm
          onCreated={() => {
            setShowCreate(false);
            setRefreshKey((key) => key + 1);
          }}
          onCancel={() => setShowCreate(false)}
        />
      ) : showBulkUpload ? (
        <BulkProblemUpload
          onUploaded={(count) => {
            setSuccess(`${count} problems uploaded successfully.`);
            setShowBulkUpload(false);
            setRefreshKey((key) => key + 1);
          }}
          onCancel={() => setShowBulkUpload(false)}
        />
      ) : loading ? (
        <p className="text-muted-foreground text-sm">Loading problems...</p>
      ) : error ? (
        <div className="border-destructive/30 bg-destructive/5 text-destructive rounded-xl border p-5 text-sm">
          {error}
        </div>
      ) : (
        <>
          <p className="text-muted-foreground mb-4 text-sm">
            {problems.length} {problems.length === 1 ? 'problem' : 'problems'}
          </p>

          {problems.length === 0 ? (
            <div className="border-border bg-card rounded-xl border px-6 py-16 text-center">
              <h2 className="text-lg font-semibold">No problems found</h2>

              <p className="text-muted-foreground mt-2 text-sm">
                Create your first problem to get started.
              </p>
            </div>
          ) : (
            <div className="border-border overflow-hidden rounded-xl border">
              <div className="divide-border divide-y">
                {problems.map((problem) => (
                  <div
                    key={problem.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-5"
                  >
                    <div>
                      <h2 className="font-semibold">{problem.title}</h2>

                      <p className="text-muted-foreground mt-1 text-sm">{problem.slug}</p>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <span className="bg-muted rounded-md px-3 py-1">{problem.difficulty}</span>

                      <span className="text-muted-foreground">{problem.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
