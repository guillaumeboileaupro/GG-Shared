export type ContactValueDto = {
  value: string;
  label?: string;
};

export type ContactSource = "local" | "google";

export interface ContactDto {
  id: string;
  firstName?: string;
  lastName?: string;
  displayName: string;
  emails: ContactValueDto[];
  phones: ContactValueDto[];
  company?: string;
  address?: string;
  notes?: string;
  tags: string[];
  source: ContactSource;
  googleResourceName?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateContactRequestDto {
  firstName?: string;
  lastName: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  notes?: string;
  tags?: string[];
}

export interface UpdateContactRequestDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  notes?: string;
  tags?: string[];
}

export interface ContactsGoogleStatusDto {
  connected: boolean;
  email?: string;
  lastSyncedAt?: string | null;
}

export interface ContactsGoogleSyncDto {
  ok: boolean;
  imported: number;
  updated: number;
  email?: string;
  lastSyncedAt?: string | null;
}
