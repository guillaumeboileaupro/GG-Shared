export type UserRole = "user" | "admin";

export interface UserPublicProfileLinksDto {
  github?: string;
  linkedin?: string;
  researchGate?: string;
}

export interface UserDto {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  avatarUrl?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  bio?: string;
  mfaEnabled?: boolean;
  publicProfileLinks?: UserPublicProfileLinksDto;
  lastLoginAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateProfileRequestDto {
  displayName?: string;
  avatarUrl?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  bio?: string;
}
