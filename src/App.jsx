import React, { useState, useRef, useEffect } from "react";

const App = () => {
  const [startQuiz, setStartQuiz] = useState(0);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (startQuiz !== 0 && bottomRef.current) {
      bottomRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [startQuiz]);

  return (
    <div className="min-h-screen bg-stone-800">
      <header className="flex justify-start items-center px-4 py-1">
        <img src="/react.png" alt="React Logo" className="h-3 w-3 mr-4" />
      </header>

      <section>
        <div className="flex flex-col md:flex-row md:justify-evenly md:items-center md:gap-6 p-4 pb-0 ">
          <div
            className="mt-6 mx-auto w-full max-w-3xl h-72 bg-center bg-cover md:rounded-lg"
            style={{ backgroundImage: "url('/bike.avif')" }}
          >
            <div className="h-full w-full bg-stone-800/50 flex flex-col items-start justify-center pl-6 md:rounded-lg">
              <h1 className="text-stone-100 text-2xl font-bold">Epic</h1>
              <h2 className="text-stone-100 text-md">a evolução mais rápida</h2>
              <p className="text-stone-100 text-xs w-64">
                As Epic são as bicicletas de corrida de Cross Country com mais
                vitórias em todo o planeta. Elas são a fusão definitiva de
                eficiência, capacidade e leveza. Da Epic 8 World Cup à Epic EVO,
                que é referência no downcountry, todas foram criadas para
                atender à sua necessidade de velocidade.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h1 className="text-center text-stone-100 text-xl md:text-3xl mb-4">
              Começe o questionário da
              <br />
              <span className="font-bold">EPIC</span>
            </h1>
            <div className="flex justify-center items-end md:justify-center md:items-end p-4 md:h-40">
              <button
                className="bg-red-600 hover:bg-red-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(1)}
              >
                Começar
              </button>
            </div>
          </div>
        </div>
        <hr className="bg-slate-200 text-2xl" />
      </section>

      {/* part 1 */}
      <section>
        {startQuiz >= 1 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Iniciando o questionário... 1/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Você costuma pedalar em trilhas de terra, com subidas e descidas
              variadas?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(2)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 2 */}
      <section>
        {startQuiz >= 2 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Excelente, próxima pergunta... 2/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Gosta de explorar percursos com terrenos diferentes, como trilhas,
              estradões e single tracks?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(3)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 3 */}
      <section>
        {startQuiz >= 3 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Ótimo, próxima pergunta... 3/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Costuma pedalar mais buscando desempenho do que apenas lazer?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(4)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 4 */}
      <section>
        {startQuiz >= 4 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Magnífico, próxima pergunta... 4/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Já enfrentou trechos técnicos com pedras, raízes ou curvas
              fechadas?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(5)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 5 */}
      <section>
        {startQuiz >= 5 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Excepcional, próxima pergunta... 5/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Você se preocupa em manter boa velocidade mesmo em terrenos
              irregulares?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(6)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 6 */}
      <section>
        {startQuiz >= 6 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Impecável, próxima pergunta... 6/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Já pedalou longas distâncias (acima de 50 km) em estradões ou
              trilhas mistas?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(7)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 7 */}
      <section>
        {startQuiz >= 7 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Notável, próxima pergunta... 7/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Valoriza conforto e tração, mesmo em subidas ou terrenos difíceis?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(8)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 8 */}
      <section>
        {startQuiz >= 8 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Admirável, próxima pergunta... 8/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Já sentiu que uma bike hardtail (só com suspensão dianteira) ficou
              limitada em algumas trilhas?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(9)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 9 */}
      <section>
        {startQuiz >= 9 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Admirável, próxima pergunta... 9/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Gosta de pedalar com ritmo forte, aproveitando bem a resposta da
              bike nas acelerações?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(10)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* part 10 */}
      <section>
        {startQuiz >= 10 && (
          <div className="flex flex-col justify-center items-center space-y-4 p-2 md:p-4">
            <h1 className="text-stone-100 text-2xl">
              Supremo, próxima e ultima pergunta... 10/10
            </h1>
            <h2 className="text-stone-100 text-xl">
              Considera importante ter uma bike leve, estável e eficiente para
              melhorar o desempenho?
            </h2>
            <div className="flex justify-evenly w-full border-b border-stone-100 pb-4">
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(11)}
              >
                Sim
              </button>
              <button
                className="bg-yellow-500 hover:bg-yellow-700 md:text-2xl rounded-md p-2"
                onClick={() => setStartQuiz(-1)}
              >
                Não
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Uma pena */}
      <section>
        {startQuiz < 0 && (
          <div className="bg-stone-300 p-4">
            <h1 className="bg-stone-100 p-2 rounded-md">
              Uma pena que você ainda não fez esse teste… A Epic 8 foi feita pra
              te mostrar o que existe além do que você já conhece. Cada trilha
              não pedalada é uma história que ainda pode ser escrita. Você já
              está sobre uma máquina feita para vencer limites — agora falta
              apenas um passo: viver tudo o que ela tem pra te oferecer.
            </h1>
          </div>
        )}
      </section>

      {/* Uau */}
      <section>
        {startQuiz >= 11 && (
          <div className=" p-4 md:px-80">
            <img
              src="/sworks.png"
              alt="Specialized S-Works"
              className=" rounded-t-md "
            />
            <h1 className="bg-stone-100 p-2 rounded-b-md">
              Parabéns! Sua jornada sobre duas rodas é um reflexo de dedicação,
              coragem e paixão pelo pedal. Você mostrou que tem alma de trilha e
              espírito de conquista. A Epic 8 foi apenas o começo — e já ficou
              pequena diante do seu potencial. Agora, o próximo nível te chama.
              Uma S-Works te espera…
            </h1>
          </div>
        )}
      </section>

      <div ref={bottomRef} />
    </div>
  );
};

export default App;
