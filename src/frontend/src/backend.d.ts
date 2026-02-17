import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ForumPost {
    id: bigint;
    content: string;
    author: Principal;
    timestamp: bigint;
}
export interface CommunityResource {
    id: string;
    title: string;
    file: ExternalBlob;
    description: string;
}
export interface ProgressTrackerData {
    completedChecklists: Array<string>;
    completedMilestones: Array<string>;
    toolProgress: Array<string>;
}
export interface ChecklistItem {
    id: string;
    completed: boolean;
    description: string;
}
export interface ForumPostList {
    post: ForumPost;
    comments: Array<[Principal, string, bigint]>;
}
export interface GuidedTool {
    id: string;
    title: string;
    completed: boolean;
    description: string;
    steps: Array<string>;
}
export interface UserProfile {
    documents: Array<string>;
    completedChecklists: Array<string>;
    role: UserRole;
    toolProgress: Array<string>;
    currentStage: LifeStage;
}
export enum LifeStage {
    workplaceInclusion = "workplaceInclusion",
    communityResources = "communityResources",
    assessments = "assessments",
    earlyChildhood = "earlyChildhood",
    schooling = "schooling",
    higherEducation = "higherEducation",
    careerPreparation = "careerPreparation"
}
export enum UserRole {
    employer = "employer",
    student = "student",
    educator = "educator",
    parent = "parent"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addChecklistItem(item: ChecklistItem): Promise<void>;
    addCommentToPost(postId: bigint, comment: string): Promise<void>;
    addCommunityResource(resourceDetails: CommunityResource): Promise<void>;
    addGuidedTool(tool: GuidedTool): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    createForumPost(content: string): Promise<ForumPost>;
    ensureAccess(): Promise<void>;
    getAllCommunityResources(): Promise<Array<CommunityResource>>;
    getAllForumPosts(): Promise<Array<ForumPostList>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getMyChecklistItems(): Promise<Array<ChecklistItem>>;
    getMyGuidedTools(): Promise<Array<GuidedTool>>;
    getProgressTrackerData(): Promise<ProgressTrackerData>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    markChecklistItemCompleted(itemId: string): Promise<void>;
    markToolCompleted(toolId: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
