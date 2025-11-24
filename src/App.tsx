import Acknowledgement from "./components/layout/Acknowledgement";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Coded by: */}
      <Acknowledgement />

      {/* Header */}
      <Header />

      {/* Main */}
      <form>Form heading</form>

      {/* Footer */}
      <div className="mt-auto"></div>
      <Footer />
    </div>
  );
};

export default App;
