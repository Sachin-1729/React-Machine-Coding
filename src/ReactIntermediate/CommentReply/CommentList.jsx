import CommentItem from "./CommentItem";
const CommentList = ({ comments, handleAddReply , handleDelete}) => {

    console.log(comments , "commet")
  return (
    <div style={{
            marginLeft:"30px",
            borderLeft:"2px solid #ddd",
            paddingLeft:"15px"
        }}>
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          handleAddReply={handleAddReply}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default CommentList;