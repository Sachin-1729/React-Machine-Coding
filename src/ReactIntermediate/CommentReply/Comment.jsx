import { useState } from "react";
import CommentList from "./CommentList";
function Comment()
{
const [comments, setComments] = useState([
  {
    id: 1,
    author: "John",
    text: "This is my first comment",
    replies: [
      {
        id: 2,
        author: "Alex",
        text: "This is a reply",
        replies: []
      }
    ]
  }

]);




function deleteComment(comments, id) {
    return comments
        .filter(comment => comment.id !== id)
        .map(comment => ({
            ...comment,
            replies: deleteComment(comment.replies, id)
        }));
}

function handleDelete(id)
{ 
    console.log(id , "delete")

    setComments((prev)=>{
        return deleteComment(prev , id)
    });
}




function addReply(comments, parentId, newReply) {
    return comments.map(comment => {
        if (comment.id === parentId) {
            return {
                ...comment,
                replies: [...comment.replies, newReply]
            };
        }

        return {
            ...comment,
            replies: addReply(comment.replies, parentId, newReply)
        };
    });
}



function handleAddReply(parentId, text) {
    const newReply = {
        id: Date.now(),
        author:"you",
        text,
        replies: []
    };

    console.log(parentId , "parentid")

    setComments(prev =>
        addReply(prev, parentId, newReply)
    );
}
 
    return(
  

    <CommentList
    comments={comments}
    handleAddReply={handleAddReply}
    handleDelete={handleDelete}   
    >
    </CommentList>
    
    
  
    )

}

export default Comment;