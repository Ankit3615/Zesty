import "./Navbar.css";
import logo from "../../assets/zesty-io.png";
import profile from "../../assets/react.svg";   // ✅ ONLY THIS PATH

const Navbar = () => {
  return (
    <div className="navbar">
      <img className="logo" src={logo} alt="logo" />
      <img className="profile" src={profile} alt="profile" />
    </div>
  );
};

export default Navbar;
