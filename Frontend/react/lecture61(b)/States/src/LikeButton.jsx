import { useState } from "react";

export default function LikeButton() {
    let [isLiked, setIsLiked] = useState(false);


function toggleLike(){
    setIsLiked(!isLiked);
};

    return (
        <div>
            <p onClick={toggleLike}>
                { isLiked ? (
                    <i className="fa-regular fa-heart"></i>
                ) : (
                    <i class="fa-sharp fa-solid fa-comment-heart"></i>
                )}
            </p>
        </div>
    );
}