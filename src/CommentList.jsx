
import User from "./Comment";

const UserList = ({ items = [] }) => {
  return (
    <div>
      {items.map((comment) => (
        <User key={comment.id} comment={comment} />
      ))}
    </div>
  );
};

export default UserList;
