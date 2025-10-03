import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-[200vh] relative">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#10192a_20%,#101959_100%)]"></div>{" "}
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
