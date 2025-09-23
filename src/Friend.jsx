import "./App.css";

export default function Friend({ friend }) {
  return (
    <div className="friend">
      <h2>Friend Name: {friend.name}</h2>
      <p>Friend Age: {friend.age}</p>
      <p>Friend Job: {friend.job}</p>
    </div>
  );
}
