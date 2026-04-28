import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';

function EditBlog() {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [img, setImg] = useState('');
  const [author, setAuthor] = useState('mario');
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  // Fetch the current data to populate the form
  useEffect(() => {
    fetch(`http://localhost:3000/blogs/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title);
        setBody(data.body);
        setImg(data.img);
        setAuthor(data.author);
      });
  }, [id]);

  function handleSubmit(e) {
    e.preventDefault();
    const blog = { title, body, img, author };

    setIsPending(true);

    fetch(`http://localhost:3000/blogs/${id}`, {
      method: 'PUT', // PUT is used to update existing data
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog)
    }).then(() => {
      setIsPending(false);
      navigate(`/blogs/${id}`);
    });
  }

  return (
    <div className="create">
      <h2>Edit Blog</h2>
      <form onSubmit={handleSubmit}>
        <label>Blog Title:</label>
        <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Blog Image:</label>
        <input type="text" required value={img} onChange={(e) => setImg(e.target.value)} />
        
        <label>Blog Body:</label>
        <textarea required value={body} onChange={(e) => setBody(e.target.value)}></textarea>
        
        <label>Blog Author:</label>
        <select value={author} onChange={(e) => setAuthor(e.target.value)}>
          <option value="mario">mario</option>
          <option value="yoshi">yoshi</option>
        </select>
        
        {!isPending && <button>Update Blog</button>}
        {isPending && <button disabled>Updating...</button>}
      </form>
    </div>
  );
}

export default EditBlog;