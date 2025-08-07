import searchIcon from "../../assets/icons/search.png";
import homeIcon from "../../assets/icons/group-46.png";
import tvShowsIcon from "../../assets/icons/group-56.png";
import moviesIcon from "../../assets/icons/group-54.png";
import genresIcon from "../../assets/icons/group-53.png";
import watchIcon from "../../assets/icons/group-47.png";

import NavMenu from "./navMenu/NavMenu";
import ProfileSection from "./profileSection/ProfileSection";
import BottomMenu from "./bottomMenu/BottomMenu";

const menuItems = [
  { label: "Search", icon: searchIcon, path: "/search" },
  { label: "Home", icon: homeIcon, path: "/" },
  { label: "TV Shows", icon: tvShowsIcon, path: "/tv-shows" },
  { label: "Movies", icon: moviesIcon, path: "/movies" },
  { label: "Genres", icon: genresIcon, path: "/genres" },
  { label: "Watch Later", icon: watchIcon, path: "/watch-later" },
];

const bottomMenuItems = [
  { label: "Language", path: "/language" },
  { label: "Get Help", path: "/help" },
  { label: "Exit", path: "/" },
];

const userData = {
  img: "https://www.w3schools.com/html/img_girl.jpg",
  firstName: "Daniel",
};

const Sidebar = ({ hovered, setHovered }) => {
  return (
    <aside
      className={`fixed left-0 top-0 h-full transition-all duration-300 ease-in-out p-0 z-60 `}
      style={{
        cursor: hovered ? "pointer" : "default",
        paddingBlock: "60px",
        paddingLeft: "34px",
        paddingRight: "41px",
        width: hovered ? "387px" : "157px",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex flex-col justify-between h-full w-full">
        {/*Profile section */}
        <ProfileSection hovered={hovered} userData={userData} />

        {/*Nav menu top */}
        <div className="flex-grow ">
          <NavMenu menuItems={menuItems} hovered={hovered} />
        </div>

        {/*Nav menu bottom */}
        <BottomMenu bottomMenuItems={bottomMenuItems} hovered={hovered} />
      </div>
    </aside>
  );
};

export default Sidebar;
