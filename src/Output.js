export default function Output({ userName, userAge }) {
  return (
    <div className="output" >
      <h1>Happy Birthday,{userName}! 🎉</h1>

      <p>Today is all about you. your joy, your light, 
and everything that makes you so incredibly special.
Cheers to {userAge}! Here's to celebrating you! 🥳</p>
      {/* <p>You are {userAge} today!</p> */}
    </div>
  );
}