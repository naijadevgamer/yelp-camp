import Acknowledgement from "./components/layout/Acknowledgement";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import IndividualCampground from "./pages/IndividualCampground";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Coded by: */}
      <Acknowledgement />

      {/* Header */}
      <Header />

      {/* Main */}
      {/* <AddNewCampground /> */}
      {/* <AddNewComment /> */}
      {/* <LandingPage /> */}
      {/* <SignInPage /> */}
      {/* <SignUpPage /> */}

      <IndividualCampground />

      {/* Footer */}
      <div className="mt-auto"></div>
      <Footer />
    </div>
  );
};

export default App;
