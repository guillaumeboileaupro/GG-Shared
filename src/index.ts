export type { ApiErrorDto, ApiResponseDto } from "./common/api-response";
export type { JsonPrimitive, JsonValue, JsonObject } from "./common/json-value";
export type { PaginationQueryDto, PaginatedResponseDto } from "./common/pagination";
export type { ErrorCode } from "./common/errors";
export { ERROR_CODES } from "./common/errors";

export type {
  RegisterRequestDto,
  LoginRequestDto,
  RefreshRequestDto,
  AuthTokenDto,
  AuthSessionDto,
  MeDto
} from "./auth/auth.dto";

export type { UserDto, UserRole, UpdateProfileRequestDto, UserPublicProfileLinksDto } from "./users/user.dto";
export type { GroupDto, CreateGroupRequestDto } from "./users/group.dto";
export type {
  MembershipDto,
  MembershipRole,
  AddMemberRequestDto,
  UpdateMembershipRequestDto
} from "./users/membership.dto";

export type {
  ResourceType,
  Permission,
  AclSubjectType,
  AclEntryDto
} from "./acl/acl.dto";

export type { FolderDto } from "./drive/folder.dto";
export type { FileItemDto, StorageBackendType } from "./drive/file.dto";
export type {
  UploadInitRequestDto,
  UploadInitResponseDto,
  UploadCompleteRequestDto,
  UploadCompleteResponseDto
} from "./drive/upload.dto";
export type { DownloadUrlDto } from "./drive/download.dto";

export type {
  AlbumDto,
  AlbumImageDto,
  AlbumDetailDto,
  CreateAlbumRequestDto,
  UpdateAlbumRequestDto,
  AddAlbumImagesRequestDto
} from "./albums/album.dto";
export type { PhotoDto, CreatePhotoRequestDto, UpdatePhotoRequestDto, PhotoScanResultDto } from "./photos/photo.dto";
export type {
  ContactDto,
  ContactSource,
  ContactValueDto,
  CreateContactRequestDto,
  UpdateContactRequestDto,
  ContactsGoogleStatusDto,
  ContactsGoogleSyncDto
} from "./contacts/contact.dto";

export type {
  ShareTargetType,
  CreateShareRequestDto,
  PatchShareRequestDto,
  ShareDto,
  ShareListItemDto,
  ShareFilePayloadDto,
  ShareFolderPayloadDto,
  ShareImagePayloadDto,
  ShareNotePayloadDto,
  ShareCalendarPayloadDto,
  ShareAlbumPayloadDto,
  ResolveShareResponseDto
} from "./shares/share.dto";

export type {
  CvDataSource,
  CvDto,
  CvEducationDto,
  CvExperienceDto,
  CvLinksDto,
  CvPublicationDto,
  CvSectionsVisibilityDto,
  CvSkillDto,
  CvSourceSettingsDto,
  UpdateCvRequestDto
} from "./cv/cv.dto";
export type {
  PublicCvActivityDto,
  PublicCvContactLinkDto,
  OrcidPublicProfileResponseDto,
  OrcidPublicWorkDto,
  OrcidPublicWorksResponseDto,
  PublicCvProfileDto,
  PublicCvSkillGroupDto,
  PublicCvTimelineEntryDto
} from "./cv/public-cv.dto";
export type {
  FileItem,
  FileListResponse,
  MoveFileRequest,
  UploadResponse,
  CreateUserFolderRequestDto,
  DeleteUserFileRequestDto,
  ListUserFilesResponseDto,
  MoveUserFileRequestDto,
  UploadUserFileRequestDto,
  UserFileItemDto,
  UserFileMutationResponseDto,
  UserFileType
} from "./files/files.dto";

export type {
  CalendarDto,
  CalendarEventDto,
  CreateCalendarEventRequestDto,
  UpdateCalendarEventRequestDto,
  CalendarNoteDto,
  BirthdayDto,
  CalendarRecurrenceDto,
  CalendarAttendeeDto,
  CalendarVisibility,
  RecurrenceFreq
} from "./calendar/calendar.dto";

export type {
  MailHeaderDto,
  CreateMailHeaderDto,
  GmailLabelDto,
  GmailAttachmentDto,
  GmailMessageDto,
  GmailThreadDto,
  GmailMessageListItemDto,
  GmailListResponseDto,
  GmailDraftDto,
  MailUploadDto,
  MailProvider,
  MailAccountDto,
  CreateImapAccountDto
} from "./mail/mail.dto";

export type {
  NoteDto,
  CreateNoteRequestDto,
  UpdateNoteRequestDto,
  NoteFolderDto,
  NoteTagCountDto,
  NoteShareDto,
  NoteRevisionDto,
  NoteContentType,
  NoteVisibility
} from "./notes/note.dto";

export type {
  NotePageDto,
  NotePageState,
  NotePageSort,
  CreateNotePageRequestDto,
  UpdateNotePageRequestDto,
  NotePageListResponseDto
} from "./notes/note-page.dto";

export type {
  NoteBlockDto,
  NoteBlockType,
  RichText,
  CreateNoteBlockRequestDto,
  UpdateNoteBlockRequestDto,
  ReorderBlocksRequestDto
} from "./notes/note-block.dto";

export type { NoteSearchResponseDto } from "./notes/note-search.dto";
export type { CreateNoteLinkRequestDto } from "./notes/note-link.dto";
export type {
  NoteTemplateDto,
  CreateNoteTemplateRequestDto,
  CreatePageFromTemplateRequestDto
} from "./notes/note-template.dto";
export type { NotePageRevisionDto } from "./notes/note-page-revision.dto";

export type {
  VaultEntryDto,
  VaultEntrySecretDto,
  CreateVaultEntryRequestDto,
  UpdateVaultEntryRequestDto,
  VaultPasswordCheckLevel,
  VaultPasswordCheckDto,
  VaultPasswordChecksDto
} from "./vault/vault.dto";
export type {
  VaultwardenProvisionStatus,
  VaultwardenSyncStatusDto,
  VaultwardenSyncPrepareDto,
  VaultwardenSyncPrepareRequestDto,
  VaultwardenSyncRunRequestDto,
  VaultwardenSyncPullDto,
  VaultwardenSyncRunDto
} from "./vault/vault-sync.dto";
