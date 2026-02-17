import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetAllForumPosts, useAddCommentToPost } from '../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function ForumPostPage() {
  const { postId } = useParams({ from: '/community/forum/$postId' });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: posts = [], isLoading } = useGetAllForumPosts();
  const addComment = useAddCommentToPost();
  const [newComment, setNewComment] = useState('');

  const isAuthenticated = !!identity;
  const post = posts.find((p) => p.post.id.toString() === postId);

  const handleAddComment = async () => {
    if (!isAuthenticated) {
      toast.error('Please log in to comment');
      return;
    }

    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    if (!post) return;

    try {
      await addComment.mutateAsync({ postId: post.post.id, comment: newComment });
      setNewComment('');
      toast.success('Comment added!');
    } catch (error) {
      console.error('Error adding comment:', error);
      toast.error('Failed to add comment');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h1 className="text-2xl font-bold">Post Not Found</h1>
        <Button onClick={() => navigate({ to: '/community/forum' })}>Back to Forum</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/community/forum' })}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Forum
      </Button>

      <Card>
        <CardHeader>
          <p className="text-sm text-muted-foreground mb-2">
            Posted by {post.post.author.toString().slice(0, 8)}...
          </p>
          <CardTitle className="text-xl">{post.post.content}</CardTitle>
        </CardHeader>
      </Card>

      <div>
        <h2 className="text-xl font-semibold mb-4">Comments ({post.comments.length})</h2>
        <div className="space-y-4">
          {post.comments.map(([author, content, timestamp], index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground mb-2">
                  {author.toString().slice(0, 8)}...
                </p>
                <p>{content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {isAuthenticated && (
        <Card>
          <CardHeader>
            <CardTitle>Add a Comment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Share your thoughts..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
            />
            <Button onClick={handleAddComment} disabled={addComment.isPending}>
              {addComment.isPending ? 'Posting...' : 'Post Comment'}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
