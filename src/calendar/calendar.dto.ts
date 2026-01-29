export interface CalendarDto {
  id: string;
  ownerId: string;
  name: string;
  createdAt?: string;
}

export type CalendarVisibility = 'private' | 'shared';
export type RecurrenceFreq = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface CalendarAttendeeDto {
  email?: string;
  name?: string;
}

export interface CalendarRecurrenceDto {
  freq: RecurrenceFreq;
  interval?: number;
  byWeekday?: number[];
  until?: string;
  count?: number;
}

export interface CalendarEventDto {
  id: string;
  occurrenceId?: string;
  parentEventId?: string;
  title: string;
  description?: string;
  location?: string;
  startAt: string;
  endAt: string;
  allDay?: boolean;
  timezone?: string;
  colorTag?: string;
  visibility?: CalendarVisibility;
  attendees?: CalendarAttendeeDto[];
  reminders?: number[];
  recurrence?: CalendarRecurrenceDto;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateCalendarEventRequestDto = Omit<
  CalendarEventDto,
  "id" | "occurrenceId" | "parentEventId" | "createdAt" | "updatedAt"
>;

export type UpdateCalendarEventRequestDto = Partial<CreateCalendarEventRequestDto>;

export interface CalendarNoteDto {
  id: string;
  title: string;
  content: string;
  pinned?: boolean;
  relatedDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BirthdayDto {
  id: string;
  name: string;
  date: string;
  year?: number;
  relation?: string;
  notes?: string;
  reminderDaysBefore?: number;
  createdAt?: string;
  updatedAt?: string;
}
