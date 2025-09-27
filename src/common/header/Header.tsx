import "./Header.css";
import Head from "./Head";
import Search from "./Search";
import Navbar from "./Navbar";

interface HeaderProps {
  CartItem: any; // Replace 'any' with the actual type if known
}

const Header: React.FC<HeaderProps> = ({ CartItem }) => {
  return (
    <>
      <Head />
      <Search CartItem={CartItem} />
      <Navbar />
    </>
  );
};

export default Header;
