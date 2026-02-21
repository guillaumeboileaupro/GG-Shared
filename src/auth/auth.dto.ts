import type { UserDto } from "../users/user.dto";

export interface RegisterRequestDto {
  email: string;
  password: string;
  displayName: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
}

export interface LoginRequestDto {
  email: string;
  password: string;
  otpCode?: string;
}

export interface RefreshRequestDto {
  refreshToken?: string;
}

export interface AuthTokenDto {
  accessToken: string;
  refreshToken?: string;
  tokenType: "Bearer";
  expiresInSeconds: number;
}

export interface AuthSessionDto {
  token: AuthTokenDto;
  user: UserDto;
}

export interface MeDto {
  user: UserDto;
}

export interface LoginRequestDto {
  email: string;
  password: string;
  otpCode?: string;
}

export interface RefreshRequestDto {
  refreshToken?: string;
}

export interface AuthTokenDto {
  accessToken: string;
  refreshToken?: string;
  tokenType: "Bearer";
  expiresInSeconds: number;
}

export interface AuthSessionDto {
  token: AuthTokenDto;
  user: UserDto;
}

export interface MeDto {
  user: UserDto;
}
