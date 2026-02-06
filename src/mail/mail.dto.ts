export interface MailHeaderDto {
  id: string;
  mailbox: string;
  messageId: string;
  from: string;
  to: string;
  subject: string;
  date: string;
}

export interface CreateMailHeaderDto {
  mailbox: string;
  messageId: string;
  from: string;
  to: string;
  subject: string;
  date: string;
}

export interface GmailLabelDto {
  id: string;
  name: string;
  type?: string;
  messageListVisibility?: string;
  labelListVisibility?: string;
  totalMessages?: number;
  totalUnread?: number;
}

export interface GmailAttachmentDto {
  attachmentId: string;
  filename: string;
  mimeType?: string;
  size?: number;
}

export interface GmailMessageDto {
  id: string;
  threadId: string;
  snippet?: string;
  from?: string;
  to?: string;
  cc?: string;
  bcc?: string;
  subject?: string;
  date?: string;
  unread?: boolean;
  starred?: boolean;
  labelIds?: string[];
  bodyText?: string;
  bodyHtml?: string;
  attachments?: GmailAttachmentDto[];
}

export interface GmailThreadDto {
  id: string;
  messages: GmailMessageDto[];
}

export interface GmailMessageListItemDto {
  id: string;
  threadId: string;
  snippet?: string;
  from?: string;
  subject?: string;
  date?: string;
  unread?: boolean;
  starred?: boolean;
  hasAttachment?: boolean;
}

export interface GmailListResponseDto {
  items: GmailMessageListItemDto[];
  nextPageToken?: string;
  resultSizeEstimate?: number;
}

export interface GmailDraftDto {
  id: string;
  message: GmailMessageDto;
}

export interface MailUploadDto {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
}

export type MailProvider = "gmail" | "imap";

export interface MailAccountDto {
  id: string;
  provider: MailProvider;
  label: string;
  email: string;
  isDefault?: boolean;
}

export interface CreateImapAccountDto {
  label?: string;
  email: string;
  username: string;
  password: string;
  imapHost: string;
  imapPort?: number;
  imapSecure?: boolean;
  smtpHost: string;
  smtpPort?: number;
  smtpSecure?: boolean;
  smtpUsername?: string;
  smtpPassword?: string;
}
