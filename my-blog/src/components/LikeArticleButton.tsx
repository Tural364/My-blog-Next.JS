// 'use client'
import { useState } from "react"

const LikeArticleButton = () => {
    const [Likes, setLikes] = useState(0)

    return(
        <div>
            <button onClick={() => setLikes(Likes + 1)}>❤️{Likes}</button>
        </div>
    )
}

export default LikeArticleButton