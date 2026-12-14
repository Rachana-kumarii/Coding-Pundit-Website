'use client';

import { useEffect, useState, type FormEvent } from 'react';

import { getActiveSession } from '@/features/auth';
import { EVENT_CATEGORIES } from '@/features/events';
import {
  EventShareActions,
  createEvent,
  deleteEvent,
  getAdminEvents,
  getEventAttendees,
  updateEvent,
  type AdminEvent,
} from '@/features/events';

const fieldClass =
  'w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary';

function EventCreateForm({ onCreated, onCancel }: { onCreated: () => void; onCancel: () => void }) {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<(typeof EVENT_CATEGORIES)[number]['value']>('workshop');
  const [startsAt, setStartsAt] = useState('');
  const [endsAt, setEndsAt] = useState('');
  const [location, setLocation] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [registrationUrl, setRegistrationUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function handleTitleChange(value: string) {
    setTitle(value);
    setSlug(
      value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      await createEvent({
        title,
        slug,
        summary,
        description,
        category,
        startsAt: new Date(startsAt).toISOString(),
        endsAt: endsAt ? new Date(endsAt).toISOString() : null,
        location,
        coverImageUrl: coverImageUrl || null,
        registrationUrl: registrationUrl || null,
      });
      onCreated();
    } catch {
      setError('Could not create event. Check the details and your permissions.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border-border bg-card space-y-5 rounded-xl border p-6">
      <div>
        <h2 className="text-xl font-semibold">Create Event</h2>
        <p className="text-muted-foreground mt-1 text-sm">New events are saved as drafts.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Title
          <input
            required
            minLength={3}
            maxLength={150}
            value={title}
            onChange={(event) => handleTitleChange(event.target.value)}
            className={fieldClass}
            placeholder="Annual Coding Hackathon"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Slug
          <input
            required
            minLength={3}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            className={fieldClass}
            placeholder="annual-coding-hackathon"
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium">
        Summary
        <input
          required
          maxLength={500}
          value={summary}
          onChange={(event) => setSummary(event.target.value)}
          className={fieldClass}
          placeholder="A short introduction to the event"
        />
      </label>

      <label className="block space-y-2 text-sm font-medium">
        Description
        <textarea
          required
          maxLength={50000}
          rows={5}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={fieldClass}
          placeholder="Event details, agenda and instructions..."
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as typeof category)}
            className={fieldClass}
          >
            {EVENT_CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium">
          Location
          <input
            required
            minLength={2}
            maxLength={200}
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className={fieldClass}
            placeholder="NIT Arunachal Pradesh / Online"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Start date and time
          <input
            required
            type="datetime-local"
            value={startsAt}
            onChange={(event) => setStartsAt(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          End date and time (optional)
          <input
            type="datetime-local"
            value={endsAt}
            onChange={(event) => setEndsAt(event.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Cover image URL (optional)
          <input
            type="url"
            value={coverImageUrl}
            onChange={(event) => setCoverImageUrl(event.target.value)}
            className={fieldClass}
            placeholder="https://..."
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          External registration URL (optional)
          <input
            type="url"
            value={registrationUrl}
            onChange={(event) => setRegistrationUrl(event.target.value)}
            className={fieldClass}
            placeholder="https://..."
          />
        </label>
      </div>

      {error && (
        <p className="bg-destructive/10 text-destructive rounded-lg p-3 text-sm">{error}</p>
      )}

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="border-border rounded-lg border px-4 py-2 text-sm"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="bg-primary text-primary-foreground rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          {saving ? 'Creating...' : 'Create Draft'}
        </button>
      </div>
    </form>
  );
}

function toDateTimeLocal(value: string | null | undefined) {
  if (!value) return '';
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function EventEditForm({
  event,
  onSaved,
  onCancel,
}: {
  event: AdminEvent;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(event.title);
  const [slug, setSlug] = useState(event.slug);
  const [summary, setSummary] = useState(event.summary);
  const [description, setDescription] = useState(event.description);
  const [category, setCategory] = useState<(typeof EVENT_CATEGORIES)[number]['value']>(
    event.category as (typeof EVENT_CATEGORIES)[number]['value'],
  );
  const [startsAt, setStartsAt] = useState(toDateTimeLocal(event.startsAt));
  const [endsAt, setEndsAt] = useState(toDateTimeLocal(event.endsAt));
  const [location, setLocation] = useState(event.location);
  const [coverImageUrl, setCoverImageUrl] = useState(event.coverImageUrl ?? '');
  const [registrationUrl, setRegistrationUrl] = useState(event.registrationUrl ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    setSaving(true);
    setError('');

    try {
      await updateEvent(event.id, {
        title,
        slug,
        summary,
        description,
        category,
        startsAt: new Date(startsAt).toISOString(),
        endsAt: endsAt ? new Date(endsAt).toISOString() : null,
        location,
        coverImageUrl: coverImageUrl || null,
        registrationUrl: registrationUrl || null,
      });
      onSaved();
    } catch {
      setError('Could not update event. Check the details and your permissions.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-primary/30 bg-card w-full space-y-4 rounded-xl border p-5"
    >
      <h2 className="text-lg font-semibold">Edit Event</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Title
          <input
            required
            minLength={3}
            maxLength={150}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Slug
          <input
            required
            minLength={3}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium">
        Summary
        <input
          required
          maxLength={500}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className={fieldClass}
        />
      </label>

      <label className="block space-y-2 text-sm font-medium">
        Description
        <textarea
          required
          rows={5}
          maxLength={50000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={fieldClass}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            className={fieldClass}
          >
            {EVENT_CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium">
          Location
          <input
            required
            minLength={2}
            maxLength={200}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Start date and time
          <input
            required
            type="datetime-local"
            value={startsAt}
            onChange={(e) => setStartsAt(e.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          End date and time
          <input
            type="datetime-local"
            value={endsAt}
            onChange={(e) => setEndsAt(e.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Cover image URL
          <input
            type="url"
            value={coverImageUrl}
            onChange={(e) => setCoverImageUrl(e.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          External registration URL
          <input
            type="url"
            value={registrationUrl}
            onChange={(e) => setRegistrationUrl(e.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      {error && (
        <p className="bg-destructive/10 text-destructive rounded-lg p-3 text-sm">{error}</p>
      )}

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="border-border rounded-lg border px-4 py-2 text-sm"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="bg-primary text-primary-foreground rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}

export function AdminEventsView() {
  const [events, setEvents] = useState<AdminEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [authorized, setAuthorized] = useState(false);
  const [canWrite, setCanWrite] = useState(false);
  const [canPublish, setCanPublish] = useState(false);
  const [canDelete, setCanDelete] = useState(false);
  const [actionError, setActionError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  const [attendeesByEvent, setAttendeesByEvent] = useState<
    Record<string, Awaited<ReturnType<typeof getEventAttendees>>['data']>
  >({});
  const [attendeeCounts, setAttendeeCounts] = useState<Record<string, number>>({});
  const [attendeesLoadingId, setAttendeesLoadingId] = useState<string | null>(null);
  const [attendeesError, setAttendeesError] = useState('');

  async function toggleAttendees(eventId: string) {
    if (expandedEventId === eventId) {
      setExpandedEventId(null);
      return;
    }

    setExpandedEventId(eventId);
    setAttendeesError('');

    if (attendeesByEvent[eventId]) return;

    setAttendeesLoadingId(eventId);
    try {
      const result = await getEventAttendees(eventId, 1, 100);
      setAttendeesByEvent((current) => ({
        ...current,
        [eventId]: result.data,
      }));
      setAttendeeCounts((current) => ({
        ...current,
        [eventId]: result.pagination.total,
      }));
    } catch {
      setAttendeesError('Could not load registrations. Please try again.');
    } finally {
      setAttendeesLoadingId(null);
    }
  }

  useEffect(() => {
    async function loadEvents() {
      setLoading(true);
      setError('');

      try {
        const user = await getActiveSession();

        if (!user) {
          setError('Please log in to access event management.');
          return;
        }

        const canRead = user.isSuperAdmin || user.permissions.includes('content:read');

        if (!canRead) {
          setError('You do not have permission to manage events.');
          return;
        }

        setAuthorized(true);
        setCanWrite(user.isSuperAdmin || user.permissions.includes('content:write'));
        setCanPublish(user.isSuperAdmin || user.permissions.includes('content:publish'));
        setCanDelete(user.isSuperAdmin || user.permissions.includes('content:delete'));

        const result = await getAdminEvents({ page: 1, limit: 100 });
        setEvents(result.data);
      } catch {
        setError('Failed to load events. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    void loadEvents();
  }, [refreshKey]);

  if (loading) {
    return <main className="mx-auto max-w-7xl px-4 py-10">Loading events...</main>;
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Event Management</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Create and manage Coding Pundit events.
          </p>
        </div>
        {authorized && canWrite && !showCreate && (
          <button
            type="button"
            onClick={() => setShowCreate(true)}
            className="bg-primary text-primary-foreground rounded-lg px-4 py-2 text-sm font-medium"
          >
            Create Event
          </button>
        )}
      </div>

      {actionError && (
        <div className="border-destructive/30 bg-destructive/5 text-destructive mb-4 rounded-lg border p-3 text-sm">
          {actionError}
        </div>
      )}

      {error ? (
        <div className="border-destructive/30 bg-destructive/5 text-destructive rounded-xl border p-5 text-sm">
          {error}
        </div>
      ) : showCreate ? (
        <EventCreateForm
          onCreated={() => {
            setShowCreate(false);
            setRefreshKey((key) => key + 1);
          }}
          onCancel={() => setShowCreate(false)}
        />
      ) : (
        <>
          <p className="text-muted-foreground mb-4 text-sm">{events.length} events</p>
          {events.length === 0 ? (
            <div className="border-border bg-card rounded-xl border px-6 py-16 text-center">
              <h2 className="text-lg font-semibold">No events found</h2>
              <p className="text-muted-foreground mt-2 text-sm">
                Create your first event to get started.
              </p>
            </div>
          ) : (
            <div className="border-border overflow-hidden rounded-xl border">
              <div className="divide-border divide-y">
                {events.map((event) => (
                  <div key={event.id} className="p-5">
                    {editingEventId === event.id ? (
                      <EventEditForm
                        event={event}
                        onSaved={() => {
                          setEditingEventId(null);
                          setRefreshKey((key) => key + 1);
                        }}
                        onCancel={() => setEditingEventId(null)}
                      />
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <h2 className="font-semibold">{event.title}</h2>
                          <p className="text-muted-foreground mt-1 text-sm">{event.slug}</p>
                          <p className="text-muted-foreground mt-1 text-xs">
                            {new Date(event.startsAt).toLocaleString('en-IN', {
                              dateStyle: 'medium',
                              timeStyle: 'short',
                            })}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="bg-muted rounded-md px-3 py-1">{event.category}</span>
                          <span className="text-muted-foreground">{event.status}</span>

                          {event.status === 'PUBLISHED' && (
                            <EventShareActions title={event.title} slug={event.slug} />
                          )}

                          <button
                            type="button"
                            onClick={() => void toggleAttendees(event.id)}
                            className="border-border hover:bg-muted rounded-lg border px-3 py-1.5 font-medium"
                          >
                            {expandedEventId === event.id
                              ? 'Hide registrations'
                              : 'View registrations'}
                            {attendeeCounts[event.id] !== undefined &&
                              ` (${attendeeCounts[event.id]})`}
                          </button>

                          {canWrite && (
                            <button
                              type="button"
                              onClick={() => {
                                setActionError('');
                                setEditingEventId(event.id);
                              }}
                              className="border-border hover:bg-muted rounded-lg border px-3 py-1.5 font-medium"
                            >
                              Edit
                            </button>
                          )}

                          {canPublish && (
                            <button
                              type="button"
                              onClick={async () => {
                                setActionError('');
                                try {
                                  await updateEvent(event.id, {
                                    status: event.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED',
                                  });
                                  setRefreshKey((key) => key + 1);
                                } catch {
                                  setActionError(
                                    'Could not update event status. Check your publish permission.',
                                  );
                                }
                              }}
                              className="border-border hover:bg-muted rounded-lg border px-3 py-1.5 font-medium"
                            >
                              {event.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                            </button>
                          )}

                          {canDelete && (
                            <button
                              type="button"
                              onClick={async () => {
                                if (
                                  !window.confirm(`Delete "${event.title}"? This cannot be undone.`)
                                )
                                  return;
                                setActionError('');
                                try {
                                  await deleteEvent(event.id);
                                  setRefreshKey((key) => key + 1);
                                } catch {
                                  setActionError(
                                    'Could not delete event. Check your delete permission.',
                                  );
                                }
                              }}
                              className="border-destructive/30 text-destructive hover:bg-destructive/5 rounded-lg border px-3 py-1.5 font-medium"
                            >
                              Delete
                            </button>
                          )}
                        </div>

                        {expandedEventId === event.id && (
                          <section className="border-border bg-muted/20 mt-5 rounded-lg border p-4">
                            <h3 className="font-semibold">Registered students</h3>

                            {attendeesLoadingId === event.id ? (
                              <p className="text-muted-foreground mt-3 text-sm">
                                Loading registrations...
                              </p>
                            ) : attendeesError ? (
                              <p role="alert" className="text-destructive mt-3 text-sm">
                                {attendeesError}
                              </p>
                            ) : (attendeesByEvent[event.id]?.length ?? 0) === 0 ? (
                              <p className="text-muted-foreground mt-3 text-sm">
                                No students have registered yet.
                              </p>
                            ) : (
                              <div className="mt-3 overflow-x-auto">
                                <table className="w-full min-w-[760px] text-left text-sm">
                                  <thead>
                                    <tr className="border-border text-muted-foreground border-b">
                                      <th className="px-3 py-2 font-medium">Name</th>
                                      <th className="px-3 py-2 font-medium">Email</th>
                                      <th className="px-3 py-2 font-medium">Roll number</th>
                                      <th className="px-3 py-2 font-medium">Branch</th>
                                      <th className="px-3 py-2 font-medium">Year</th>
                                      <th className="px-3 py-2 font-medium">Registered at</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {attendeesByEvent[event.id]?.map((attendee) => (
                                      <tr
                                        key={attendee.id}
                                        className="border-border border-b last:border-0"
                                      >
                                        <td className="px-3 py-2">{attendee.fullName}</td>
                                        <td className="px-3 py-2">{attendee.email}</td>
                                        <td className="px-3 py-2">{attendee.rollNumber ?? '—'}</td>
                                        <td className="px-3 py-2">{attendee.branch ?? '—'}</td>
                                        <td className="px-3 py-2">{attendee.year ?? '—'}</td>
                                        <td className="px-3 py-2">
                                          {new Date(attendee.registeredAt).toLocaleString('en-IN')}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                                <p className="text-muted-foreground mt-3 text-xs">
                                  Showing {attendeesByEvent[event.id]?.length ?? 0} of{' '}
                                  {attendeeCounts[event.id] ?? 0} registrations.
                                </p>
                              </div>
                            )}
                          </section>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}
