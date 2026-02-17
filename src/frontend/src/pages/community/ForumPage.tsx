import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetAllForumPosts, useCreateForumPost } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export default function ForumPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: posts = [], isLoading } = useGetAllForumPosts();
  const createPost = useCreateForumPost();
  const [newPostContent, setNewPostContent] = useState('');

  const isAuthenticated = !!identity;

  const handleCreatePost = async () => {
    if (!isAuthenticated) {
      toast.error('Please log in to create posts');
      return;
    }

    if (!newPostContent.trim()) {
      toast.error('Please enter post content');
      return;
    }

    try {
      await createPost.mutateAsync(newPostContent);
      setNewPostContent('');
      toast.success('Post created successfully!');
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Failed to create post');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading forum...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Community Forum</h1>
        <p className="text-muted-foreground">Connect with others and share experiences</p>
      </div>

      {isAuthenticated && (
        <Card>
          <CardHeader>
            <CardTitle>Create a Post</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Share your thoughts, questions, or experiences..."
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              rows={4}
            />
            <Button onClick={handleCreatePost} disabled={createPost.isPending}>
              {createPost.isPending ? 'Posting...' : 'Post'}
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {posts.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No Posts Yet</CardTitle>
              <CardDescription>Be the first to start a conversation!</CardDescription>
            </CardHeader>
          </Card>
        ) : (
          posts.map((postList) => (
            <Card
              key={postList.post.id.toString()}
              className="cursor-pointer hover:shadow-lg transition-all"
              onClick={() => navigate({ to: `/community/forum/${postList.post.id.toString()}` })}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-2">
                      Posted by {postList.post.author.toString().slice(0, 8)}...
                    </p>
                    <p className="text-base">{postList.post.content}</p>
                  </div>
                  <MessageSquare className="h-5 w-5 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {postList.comments.length} {postList.comments.length === 1 ? 'comment' : 'comments'}
                </p>
              </CardHeader>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
