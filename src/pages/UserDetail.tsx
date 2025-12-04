import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  CircularProgress,
  Alert,
  Stack,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { RootState, AppDispatch } from '../store';
import { addPost, updatePost, deletePost } from '../store/postsSlice';
import { setUsers } from '../store/usersSlice';
import type { Post } from '../types';

const POSTS_PER_PAGE = 5;

export const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [formData, setFormData] = useState({ title: '', body: '' });

  const users = useSelector((state: RootState) => state.users.data);
  const reduxPosts = useSelector((state: RootState) => state.posts.data);
  const allPosts = reduxPosts;

  const userId = parseInt(id || '1', 10);
  const user = users.find((u) => u.id === userId);

  // Filter posts for current user and by search term
  const filteredPosts = allPosts.filter(
    (post) =>
      post.userId === userId &&
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  // Fetch all users if not loaded
  useEffect(() => {
    if (users.length === 0) {
      const fetchUsers = async () => {
        try {
          const response = await fetch('/data/users.json');
          const data = await response.json();
          dispatch(setUsers(data));
        } catch (err) {
          console.error('Failed to fetch users:', err);
        }
      };
      fetchUsers();
    }
  }, [users.length, dispatch]);

  // Fetch posts for current user
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const response = await fetch('/data/posts.json');
        const allPosts = await response.json();
        const userPosts = allPosts.filter((post: Post) => post.userId === userId);
        
        // Dispatch all posts to store (they get filtered by component)
        dispatch({ type: 'posts/setPosts', payload: userPosts });
      } catch (err) {
        console.error('Failed to fetch posts:', err);
      }
    };

    fetchPosts();
  }, [userId, dispatch]);

  const handleOpenDialog = (post?: Post) => {
    if (post) {
      setEditingPost(post);
      setFormData({ title: post.title, body: post.body });
    } else {
      setEditingPost(null);
      setFormData({ title: '', body: '' });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingPost(null);
    setFormData({ title: '', body: '' });
  };

  const handleSavePost = () => {
    if (!formData.title.trim() || !formData.body.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (editingPost) {
      dispatch(
        updatePost({
          ...editingPost,
          title: formData.title,
          body: formData.body,
        })
      );
    } else {
      const newPost: Post = {
        userId,
        id: Math.max(...allPosts.map((p) => p.id), 0) + 1,
        title: formData.title,
        body: formData.body,
      };
      dispatch(addPost(newPost));
    }

    handleCloseDialog();
    setCurrentPage(1); // Reset to first page
  };

  const handleDeletePost = (postId: number) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(postId));
    }
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/dashboard')}
          sx={{ mb: 2 }}
        >
          Back to Users
        </Button>
        <Typography variant="h4" component="h1" gutterBottom>
          {user.name}
        </Typography>
      </Box>

      {/* User Info Card */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Stack spacing={1}>
            <Typography>
              <strong>Email:</strong> {user.email}
            </Typography>
            <Typography>
              <strong>Phone:</strong> {user.phone}
            </Typography>
            <Typography>
              <strong>Website:</strong>{' '}
              <Box component="a" href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                {user.website}
              </Box>
            </Typography>
            <Typography>
              <strong>Company:</strong> {user.company.name}
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      {/* Posts Section */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" component="h2">
            Posts ({filteredPosts.length})
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            Add Post
          </Button>
        </Box>

        {/* Search Bar */}
        <TextField
          fullWidth
          placeholder="Search posts by title..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          sx={{ mb: 3 }}
        />

        {allPosts.filter((p) => p.userId === userId).length > 0 ? (
          <>
            <Stack spacing={2}>
              {paginatedPosts.map((post) => (
                <Card key={post.id}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" component="h3" gutterBottom>
                          {post.title}
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                          {post.body}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
                        <Button
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => handleOpenDialog(post)}
                          variant="outlined"
                        >
                          Edit
                        </Button>
                        <Button
                          size="small"
                          startIcon={<DeleteIcon />}
                          onClick={() => handleDeletePost(post.id)}
                          variant="outlined"
                          color="error"
                        >
                          Delete
                        </Button>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Stack>

            {/* Pagination */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, value) => setCurrentPage(value)}
                />
              </Box>
            )}
          </>
        ) : (
          <Alert severity="info">No posts found.</Alert>
        )}
      </Box>

      {/* Add/Edit Post Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingPost ? 'Edit Post' : 'Add New Post'}
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            fullWidth
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Content"
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            multiline
            rows={4}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSavePost} variant="contained">
            {editingPost ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
