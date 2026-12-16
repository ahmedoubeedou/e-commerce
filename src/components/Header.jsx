//import fichier css
import { Link } from "react-router-dom";
import BareRecherche from "./componentHeadr/BareRecherche";
import "./component.css";
import { useContext } from "react";
import { UserContext } from "../context/userInformation";
import Avatar from "@mui/material/Avatar";
import logo from "../assets/logo/ecommerce-logo-design-vector.jpg";
function Header({recherche}) {
  const { userInformation, updateUserInformation } = useContext(UserContext);
  return (
    <header className="header flex items-center justify-between">
      <div>
        <div className="m-2">
          <img src={logo} className="w-16 " />
        </div>
      </div>
      <div
        className={`"flex items-center justify-center flex-col gap-1" ${userInformation?.user?.name ? "" : "hidden"}`}
      >
        <Avatar
          alt={userInformation?.user?.name}
          src={userInformation?.user?.avatar}
        />
        <span className="ml-2">{userInformation?.user?.name}</span>
      </div>
      <div>
        <BareRecherche  recherche = {recherche}/>
          {/* <input type="text" /> */}
      </div>
      <nav className="nav">
        <ul className="flex gap-2">
          <Link to="/">
            <li className="hover">All Product</li>
          </Link>
          <Link to="/">
            <li className="hover">Filter Products</li>
          </Link>
          <Link to="/">
            <li className="hover">Categories</li>
          </Link>
          <Link to="/">
            <li className="hover">Users</li>
          </Link>
        </ul>
      </nav>
      <div className="corrige-ui" />
    </header>
  );
}
export default Header;