export default function Output({ userName, userAge, message }) {
  return (
    <div className="output" >
      <h1>Happy Birthday,{userName}! 🎉</h1>

      <p>{message}  </p>
      <p>You are {userAge} today!</p>
    </div>
  );
}