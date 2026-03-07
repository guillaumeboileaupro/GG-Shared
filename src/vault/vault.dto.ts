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
