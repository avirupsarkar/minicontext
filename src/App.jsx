import Login from "./components/Login";
import Profile from "./components/Profile";
import UserContextProvider from "./context/UserContextProvider";
import "./App.css";

function App() {
  return (
    <UserContextProvider>
      <h1 className="text-center text-4xl  p-4 bg-green-600">miniContext</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;
