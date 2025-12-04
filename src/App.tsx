import Acknowledgement from "./components/layout/Acknowledgement";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import FormItem from "./components/form/FormItem";
import Button from "./components/Button";
import AddNewCampground from "./pages/AddNewCamp";
import AddNewComment from "./pages/AddNewComment";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Coded by: */}
      <Acknowledgement />

      {/* Header */}
      <Header />

      {/* Main */}
      {/* <AddNewCampground /> */}
      <AddNewComment />
      <SignIn />
      <SignUp />

      {/* Footer */}
      <div className="mt-auto"></div>
      <Footer />
    </div>
  );
};

export default App;
