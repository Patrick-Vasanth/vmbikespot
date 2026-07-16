import Logo from "../Images/ImportedPhoto.751212693.906417.jpeg";
import "./Common.css";
import SearchIcon from "@mui/icons-material/Search";
import {  NavLink } from "react-router-dom";
import HomeIcon from '@mui/icons-material/Home';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';


export default function NavBar({ onSearch }) {
  return (
    <div className="navBar">
      <div className="logo">
        <img src={Logo} alt="Logo" />
      </div>
      <div className="searchBar">
        <input type="text" placeholder="Search" onChange={(e) => onSearch(e.target.value)}/>
        <button>
          <SearchIcon />
        </button>
      </div>
      <div className="home">
        <NavLink  to="/" className="homeLink" activeclassname="active"><HomeIcon style={{color:"#fff"}} /> Home</NavLink>
      </div>
      <div className="category">
        <button className="hoverme" aria-haspopup="true" aria-expanded="false">
          Catergory
        </button>
        <div className="submenu-wrapper">
          <ul className="navList" role="menu">
            <li role="menuitem" tabIndex="0">
              Helemets
            </li>
            <li role="menuitem" tabIndex="0">
              Accesories
            </li>
            <li role="menuitem" tabIndex="0">
              Riding gears
            </li>
          </ul>
        </div>
      </div>
      <div className="service">
        <NavLink to="/service" className="serviceLink" activeclassname="active">
        <SupportAgentIcon style={{color:"#fff"}} />
          Our Services
        </NavLink>
      </div>
    </div>
  );
}
