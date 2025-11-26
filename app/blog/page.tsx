import blogpost from "@/components/mockdata/posts"
import Link from "next/link";

const BlogPage = () => {
  return (
    <div>
      <h1>Blog Page</h1>
      <div className="flex flex-wrap gap-2">
        {blogpost.map((post) => (
          <div key={post.id} className="border p-4 rounded-md w-60 m-2">
            <Link href={`/blog/${post.title}`}>
              <p>{post.title}</p>
              <p>{post.likes}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;