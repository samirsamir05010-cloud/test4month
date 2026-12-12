import { useEffect, useState } from "react";
import CommentList from "./CommentList";

const App = () => {
  const [comments, setComments] = useState([]);

  const getComments = async () => {
    try {
      const respone = await fetch("https://dummyjson.com/comments");
      const data = await respone.json();
      setComments(data.comments);
    } catch (err) {
      console.error("Ошибка при получение данных:", err);
    }
  };

  useEffect(() => {
    getComments();
  }, []);

  return (
    <div>
      <CommentList items={comments} />
    </div>
  );
};

export default App;
