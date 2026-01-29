export type MembershipRole = "member" | "manager";

export interface MembershipDto {
  id: string;
  userId: string;
  groupId: string;
  role: MembershipRole;
  createdAt?: string;
}

export interface AddMemberRequestDto {
  userId: string;
  role: MembershipRole;
}

export interface UpdateMembershipRequestDto {
  role: MembershipRole;
}
