import { useState } from "react";

function App() {
  // React state → counter example (screenshot me count + setCount tha)
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col max-w-[1000px] mx-auto">
      {/* TOP NAV BAR */}
      <section className="min-h-screen flex flex-col">
        {/* HEADER BAR */}
        <header className="flex items-center justify-between p-4">
          {/* LEFT SIDE TITLE */}
          <h1 className="text-blue-400">FreeScribe</h1>

          {/* RIGHT SIDE BUTTON */}
          <button
            className="bg-blue-400 text-white px-4 py-2 rounded"
            onClick={() => setCount(count + 1)}
          >
            +1
          </button>
        </header>

        {/* MAIN AREA  */}
        <main className="flex flex-col justify-center items-center mt-6">
          {/* TEXT AREA  */}
          <textarea
            className="border p-4 w-full max-w-xl"
            placeholder="Type something..."
            rows="6"
          ></textarea>

          {/* Count display (screenshot me neeche 'asdasd' tha, yahan dynamically count show hoga) */}
          <p className="text-green-400 mt-4">{count}</p>
        </main>
      </section>
    </div>
  );
}

export default App;
