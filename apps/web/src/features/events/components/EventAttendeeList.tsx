'use client';

import { useEffect, useState } from 'react';

import { describeApiError } from '@/features/problems';

import { getAllEventAttendees, type EventAttendee } from '../api/events.api';
import { formatEventDate } from '../lib/format-event-date';

interface EventAttendeeListProps {
  eventId: string;
  onLoaded: (eventId: string, total: number) => void;
}

export function EventAttendeeList({ eventId, onLoaded }: EventAttendeeListProps) {
  const [attendees, setAttendees] = useState<EventAttendee[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getAllEventAttendees(eventId)
      .then((items) => {
        if (!active) return;
        setAttendees(items);
        onLoaded(eventId, items.length);
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setError(describeApiError(loadError, 'Could not load registrations. Please try again.'));
      });

    return () => {
      active = false;
    };
  }, [eventId, onLoaded]);

  return (
    <section className="border-border bg-muted/20 mt-5 rounded-lg border p-4">
      <h3 className="font-semibold">Registered students</h3>

      {error ? (
        <p role="alert" className="text-destructive mt-3 text-sm">
          {error}
        </p>
      ) : !attendees ? (
        <p className="text-muted-foreground mt-3 text-sm">Loading registrations...</p>
      ) : attendees.length === 0 ? (
        <p className="text-muted-foreground mt-3 text-sm">No students have registered yet.</p>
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
              {attendees.map((attendee) => (
                <tr key={attendee.id} className="border-border border-b last:border-0">
                  <td className="px-3 py-2">{attendee.fullName}</td>
                  <td className="px-3 py-2">{attendee.email}</td>
                  <td className="px-3 py-2">{attendee.rollNumber ?? '—'}</td>
                  <td className="px-3 py-2">{attendee.branch ?? '—'}</td>
                  <td className="px-3 py-2">{attendee.year ?? '—'}</td>
                  <td className="px-3 py-2">{formatEventDate(attendee.registeredAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-muted-foreground mt-3 text-xs">
            {attendees.length} {attendees.length === 1 ? 'registration' : 'registrations'}
          </p>
        </div>
      )}
    </section>
  );
}
