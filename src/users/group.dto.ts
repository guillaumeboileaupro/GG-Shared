export interface GroupDto {
  id: string;
  ownerId: string;
  name: string;
  description?: string;
  createdAt?: string;
}

export interface CreateGroupRequestDto {
  name: string;
  description?: string;
}
