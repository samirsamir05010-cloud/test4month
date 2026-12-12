import './comment.css';

const Comment = ({ comment }) => {
  return (
    <div className='block'>
      <div className="container">
        
      <h3 className="fullname">{comment.user.fullName}</h3>
      <p className="paragraf">{comment.body}</p>
      <p className="like">Likes: {comment.likes}</p>
    </div>
    </div>
  );
};

export default Comment;
