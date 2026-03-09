export type VaultwardenProvisionStatus = "never" | "success" | "error" | "disabled";

export interface VaultwardenSyncStatusDto {
  enabled: boolean;
  autoProvisionEnabled: boolean;
  baseUrl: string;
  userEmail: string;
  provisioned: boolean;
  provisionStatus: VaultwardenProvisionStatus;
  lastProvisionAttemptAt?: string;
  lastProvisionedAt?: string;
  lastProvisionMessage?: string;
  lastSyncPreparedAt?: string;
  pendingInternalEntries: number;
}

export interface VaultwardenSyncPrepareDto {
  filename: string;
  csv: string;
  count: number;
  mode: "all" | "pending";
  preparedAt: string;
}

export interface VaultwardenSyncPrepareRequestDto {
  mode?: "all" | "pending";
}

export interface VaultwardenSyncRunRequestDto extends VaultwardenSyncPrepareRequestDto {
  pullCsv?: string;
  pullFilename?: string;
}

export interface VaultwardenSyncPullDto {
  source: "vaultwarden_csv";
  filename?: string;
  rowsTotal: number;
  rowsProcessed: number;
  imported: number;
  updated: number;
  unchanged: number;
  skipped: number;
  skippedMissingPassword: number;
  skippedUnsupportedType: number;
  skippedInvalid: number;
  pulledAt: string;
}

export interface VaultwardenSyncRunDto {
  status: VaultwardenSyncStatusDto;
  prepared: VaultwardenSyncPrepareDto;
  pull?: VaultwardenSyncPullDto;
}
