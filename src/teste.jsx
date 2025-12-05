const App = () => {
  const [messageID, setMessageID] = useState(0);

  return (
    <div>
      <button
        className="bg-blue-600 text-white p-2 rounded-md m-2 hover:bg-blue-700"
        onClick={() => setMessageID(1)}
      >
        Sim
      </button>

      <button
        className="bg-blue-600 text-white p-2 rounded-md m-2 hover:bg-blue-700"
        onClick={() => setMessageID(2)}
      >
        Nao
      </button>

      {messageID == 1 && (
        <div className="flex items-center justify-center text-purple-500">
          Maravilha, parabéns, continue estudando...
        </div>
      )}

      {messageID == 2 && (
        <div className="flex items-center justify-center text-red-800">
          Que pena, continue estudando...
        </div>
      )}
    </div>
  );
};
