export interface VaultEntryDto {
  id: string;
  title: string;
  username: string;
  uri?: string;
  notes?: string;
  hasPassword: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface VaultEntrySecretDto {
  id: string;
  password: string;
}

export interface CreateVaultEntryRequestDto {
  title: string;
  username?: string;
  uri?: string;
  password: string;
  notes?: string;
}

export interface UpdateVaultEntryRequestDto {
  title?: string;
  username?: string;
  uri?: string;
  password?: string;
  notes?: string;
}

export type VaultPasswordCheckLevel = "weak" | "medium" | "strong" | "very-strong" | "unknown";

export interface VaultPasswordCheckDto {
  entryId: string;
  available: boolean;
  score: number;
  level: VaultPasswordCheckLevel;
  reused: number;
}

export interface VaultPasswordChecksDto {
  items: VaultPasswordCheckDto[];
  generatedAt: string;
}
