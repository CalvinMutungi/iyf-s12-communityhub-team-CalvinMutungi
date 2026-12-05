import { useNavigate } from 'react-router-dom';
import CreatePost from '../components/CreatePost';

export default function CreatePostPage({ onCreate }) {
  const navigate = useNavigate();

  function handleCreated(newPost) {
    onCreate(newPost);
    navigate('/posts');
  }

  return (
    <div>
      <CreatePost onCreate={handleCreated} />
    </div>
  );
}
