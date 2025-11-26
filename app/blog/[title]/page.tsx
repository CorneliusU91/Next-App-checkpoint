"use client";

import { useParams } from "next/navigation"

const BlogDetails = () => {
    const { title } = useParams();
  return (
    <div>
        <h2>Weclcome to Blog details { title }</h2>

    </div>
  )
}

export default BlogDetails