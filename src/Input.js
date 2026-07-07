import { Link } from "react-router-dom";

export default function Input({ name, setName, age, setAge, image, setImage }) {
  function handleUpload(e) {
    const files = Array.from(e.target.files);
    setImage(files);
  }
  return (
    <form className="form">
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
    <label htmlFor="images" className="upload-btn">
  📸 Upload your favourite Photos - as many as you'd like💌
</label>

<input
  id="images"
  type="file"
  accept="image/*"
  multiple
  onChange={handleUpload}
  hidden
/>

      <Link to="/Happybirthday">
        {" "}
        <button type="button" onClick={() => {}}>
          Continue
        </button>
      </Link>
      <Link to="/Gallery">
        {" "}
        <button type="button" disabled={image.length === 0} onClick={() => {}}>
          Skip to Gallery
        </button>
      </Link>
    </form>
  );
}
