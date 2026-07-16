import { Link, useNavigate } from "react-router-dom";

export default function Input({
  name,
  setName,
  age,
  setAge,
  image,
  setImage,
  message,
  setMessage,
}) {
  const navigate = useNavigate();

  function handleUpload(e) {
    const files = Array.from(e.target.files);
    setImage(files);
  }

  async function handleSubmit() {
    console.log("Button clicked");
    try {
      const response = await fetch( "https://todayisforyou.onrender.com/cards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          age,
          message,
        }),
      });

console.log(response);

      const data = await response.json();

      console.log(data);

      navigate(`/card/${data.cardId}`);
    } catch (error) {
      console.error("Error creating card:", error);
    }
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

      <input
        type="text"
        placeholder="Enter your special message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <label htmlFor="images" className="upload-btn">
        📸 Upload your favourite Photos - as many as you'd like 💌
      </label>

      <input
        id="images"
        type="file"
        accept="image/*"
        multiple
        onChange={handleUpload}
        hidden
      />

      <button type="button" onClick={handleSubmit}>
        Continue
      </button>

      <Link to="/Gallery">
        <button
          type="button"
          disabled={image.length === 0}
        >
          Skip to Gallery
        </button>
      </Link>
    </form>
  );
}