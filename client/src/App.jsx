import Chat from "./components/Chat";

function App() {

  const currentUserId = "USER_1_ID";
  const receiverId = "USER_2_ID";

  return (
    <div>
      <Chat
        currentUserId={currentUserId}
        receiverId={receiverId}
      />
    </div>
  );
}

export default App;
