import "./App.css";
import Card from "./components/card";
function App() {
  let myObj = {
    username: "hitesh",
    age: 21,
  };
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-8 bg-gray-100 p-6">
        <h1 className="bg-green-400 text-black p-4 rounded-xl">
          Tailwind Test
        </h1>
      </div>
      <Card userName="chaiaurcode" />
      <Card />
      <Card />
    </>
  );
}

export default App;
