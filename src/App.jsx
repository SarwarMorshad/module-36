import "./App.css";

function App() {
  return (
    <>
      <Person name="John Doe" tech="React"></Person>
      <Person name="Jane Smith" tech="Angular"></Person>
      <Sport></Sport>
      <Car></Car>
      <Friend name="Alice"></Friend>
    </>
  );
}

function Person(props) {
  // const name = "John Doe";
  const { name, tech } = props; // Destructuring props

  return (
    // Added className for styling
    <div className="person">
      <h2>Person Name: {name}</h2>
      <p>Technology: {tech}</p>
    </div>
  );
}

function Sport() {
  // Inline style object
  const sportStyle = {
    border: "2px solid blue",
    borderRadius: "8px",
    padding: "16px",
    margin: "16px",
  };

  return (
    <div style={sportStyle}>
      <h2>Sport Name: Football</h2>
    </div>
  );
}

function Car() {
  return (
    <div
      style={{
        border: "2px solid green",
        borderRadius: "8px",
        padding: "16px",
      }}
    >
      <h2>Car Name: Tesla</h2>
    </div>
  );
}

function Friend({ name }) {
  return (
    <div>
      <h2>Friend Name: {name}</h2>
    </div>
  );
}

export default App;
