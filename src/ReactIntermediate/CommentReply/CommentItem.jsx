import { useState } from "react";
import CommentList from "./CommentList";
const CommentItem = ({ comment, handleAddReply , handleDelete }) => {
    const [isWriting , setIsWriting] = useState(false);
    const [reply , setReply] = useState(null);




  return (
    <div className="comment-item">

      <h4>{comment.author}</h4>

      <p>{comment.text}</p>

      <button onClick={()=>{setIsWriting(true)}}  >Reply</button>
     {isWriting && ( <div>
              <input onChange={(e)=>setReply((prev)=>{return e.target.value})} />
       <button onClick={()=>
       
       {handleAddReply(comment.id , reply)
        setReply(null)
        setIsWriting(false)



       } 

    
    }  >Submit</button>


      </div>
    )}

   
      <button onClick={()=>{
        handleDelete(comment.id)
      }} >Delete</button>

      {/* Render nested replies */}
      {comment.replies.length > 0 && (
        <div style={{
            marginLeft:"30px",
            borderLeft:"2px solid #ddd",
            paddingLeft:"15px"
        }}>
          <CommentList
            comments={comment.replies}
            handleAddReply={handleAddReply}
            handleDelete={handleDelete}
          />
        </div>
      )}

    </div>
  );
};

export default CommentItem;