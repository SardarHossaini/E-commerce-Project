import "./Header.css";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import Head from "./Head";
import Search from "./Search";
import Navbar from "./Navbar";

const Header: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("AppContext not found");
  const { CartItem } = context;
  return (
    <>
      <Head />
      <Search CartItem={CartItem} />
      <Navbar />
    </>
  );
};

export default Header;
