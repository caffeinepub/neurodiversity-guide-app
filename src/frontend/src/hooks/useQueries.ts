import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ChecklistItem, GuidedTool, CommunityResource, ForumPost, ForumPostList, ProgressTrackerData } from '../backend';

export function useGetAllCommunityResources() {
  const { actor, isFetching } = useActor();

  return useQuery<CommunityResource[]>({
    queryKey: ['communityResources'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCommunityResources();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllForumPosts() {
  const { actor, isFetching } = useActor();

  return useQuery<ForumPostList[]>({
    queryKey: ['forumPosts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllForumPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateForumPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createForumPost(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forumPosts'] });
    },
  });
}

export function useAddCommentToPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, comment }: { postId: bigint; comment: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCommentToPost(postId, comment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forumPosts'] });
    },
  });
}

export function useGetMyChecklistItems() {
  const { actor, isFetching } = useActor();

  return useQuery<ChecklistItem[]>({
    queryKey: ['myChecklistItems'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyChecklistItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkChecklistItemCompleted() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.markChecklistItemCompleted(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myChecklistItems'] });
      queryClient.invalidateQueries({ queryKey: ['progressTrackerData'] });
    },
  });
}

export function useAddChecklistItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (item: ChecklistItem) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addChecklistItem(item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myChecklistItems'] });
    },
  });
}

export function useGetMyGuidedTools() {
  const { actor, isFetching } = useActor();

  return useQuery<GuidedTool[]>({
    queryKey: ['myGuidedTools'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyGuidedTools();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkToolCompleted() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (toolId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.markToolCompleted(toolId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myGuidedTools'] });
      queryClient.invalidateQueries({ queryKey: ['progressTrackerData'] });
    },
  });
}

export function useAddGuidedTool() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tool: GuidedTool) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addGuidedTool(tool);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myGuidedTools'] });
    },
  });
}

export function useGetProgressTrackerData() {
  const { actor, isFetching } = useActor();

  return useQuery<ProgressTrackerData>({
    queryKey: ['progressTrackerData'],
    queryFn: async () => {
      if (!actor) return { completedMilestones: [], completedChecklists: [], toolProgress: [] };
      return actor.getProgressTrackerData();
    },
    enabled: !!actor && !isFetching,
  });
}
