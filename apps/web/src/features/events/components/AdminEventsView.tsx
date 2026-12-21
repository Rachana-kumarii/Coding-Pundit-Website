'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';

import { getActiveSession } from '@/features/auth';
import {
  EVENT_CATEGORIES,
  EVENT_FIELD_LABELS,
  EventShareActions,
  createEvent,
  deleteEvent,
  formatEventDate,
  fromIndiaDateTimeInput,
  getAllAdminEvents,
  toIndiaDateTimeInput,
  updateEvent,
  type AdminEvent,
} from '@/features/events';
import { describeApiError } from '@/features/problems';

import { EventAttendeeList } from './EventAttendeeList';

const fieldClass =
  'w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary';

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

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
    if (slug === toSlug(title)) setSlug(toSlug(value));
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
        startsAt: fromIndiaDateTimeInput(startsAt),
        endsAt: endsAt ? fromIndiaDateTimeInput(endsAt) : null,
        location,
        coverImageUrl: coverImageUrl || null,
        registrationUrl: registrationUrl || null,
      });
      onCreated();
    } catch (saveError) {
      setError(
        describeApiError(
          saveError,
          'Could not create event. Check your connection and try again.',
          EVENT_FIELD_LABELS,
        ),
      );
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
            maxLength={180}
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
  const [startsAt, setStartsAt] = useState(toIndiaDateTimeInput(event.startsAt));
  const [endsAt, setEndsAt] = useState(toIndiaDateTimeInput(event.endsAt));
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
        startsAt: fromIndiaDateTimeInput(startsAt, event.startsAt),
        endsAt: endsAt ? fromIndiaDateTimeInput(endsAt, event.endsAt) : null,
        location,
        coverImageUrl: coverImageUrl || null,
        registrationUrl: registrationUrl || null,
      });
      onSaved();
    } catch (saveError) {
      setError(
        describeApiError(
          saveError,
          'Could not update event. Check your connection and try again.',
          EVENT_FIELD_LABELS,
        ),
      );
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
            maxLength={180}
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
  const [events, setEvents] = useState<AdminEvent[] | null>(null);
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
  const [attendeeCounts, setAttendeeCounts] = useState<Record<string, number>>({});
  const [isActing, setIsActing] = useState(false);

  const rememberAttendeeCount = useCallback((eventId: string, total: number) => {
    setAttendeeCounts((current) => ({ ...current, [eventId]: total }));
  }, []);

  async function runAction(action: () => Promise<unknown>, fallback: string) {
    setActionError('');
    setIsActing(true);

    try {
      await action();
      setRefreshKey((key) => key + 1);
    } catch (failure) {
      setActionError(describeApiError(failure, fallback, EVENT_FIELD_LABELS));
    } finally {
      setIsActing(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      setError('');

      try {
        const user = await getActiveSession();

        if (!active) return;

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

        const allEvents = await getAllAdminEvents();

        if (active) setEvents(allEvents);
      } catch (loadError) {
        if (!active) return;
        setError(describeApiError(loadError, 'Failed to load events. Please try again.'));
      }
    }

    void loadEvents();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  if (!events && !error) {
    return <div className="mx-auto max-w-7xl px-4 py-10">Loading events...</div>;
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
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

      {error || !events ? (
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
          <p className="text-muted-foreground mb-4 text-sm">
            {events.length} {events.length === 1 ? 'event' : 'events'}
          </p>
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
                            {formatEventDate(event.startsAt)}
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
                            onClick={() =>
                              setExpandedEventId(expandedEventId === event.id ? null : event.id)
                            }
                            className="border-border hover:bg-muted rounded-lg border px-3 py-1.5 font-medium"
                          >
                            {expandedEventId === event.id
                              ? 'Hide registrations'
                              : 'View registrations'}
                            {attendeeCounts[event.id] !== undefined &&
                              ` (${attendeeCounts[event.id]})`}
                          </button>

                          {canWrite && (canPublish || event.status !== 'PUBLISHED') && (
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
                              disabled={isActing}
                              onClick={() =>
                                void runAction(
                                  () =>
                                    updateEvent(event.id, {
                                      status: event.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED',
                                    }),
                                  'Could not update event status. Please try again.',
                                )
                              }
                              className="border-border hover:bg-muted rounded-lg border px-3 py-1.5 font-medium disabled:opacity-50"
                            >
                              {event.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                            </button>
                          )}

                          {canDelete && (
                            <button
                              type="button"
                              disabled={isActing}
                              onClick={() => {
                                if (
                                  !window.confirm(`Delete "${event.title}"? This cannot be undone.`)
                                )
                                  return;
                                void runAction(
                                  () => deleteEvent(event.id),
                                  'Could not delete event. Please try again.',
                                );
                              }}
                              className="border-destructive/30 text-destructive hover:bg-destructive/5 rounded-lg border px-3 py-1.5 font-medium disabled:opacity-50"
                            >
                              Delete
                            </button>
                          )}
                        </div>

                        {expandedEventId === event.id && (
                          <EventAttendeeList eventId={event.id} onLoaded={rememberAttendeeCount} />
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
    </div>
  );
}
