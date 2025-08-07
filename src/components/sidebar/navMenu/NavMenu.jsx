import { useLocation, Link } from "react-router-dom";

const NavMenu = ({ menuItems, hovered }) => {
  const location = useLocation();

  return (
    <nav className="flex flex-col  gap-4">
      {menuItems.map((item, index) => {
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={index}
            to={item.path}
            className="flex items-center gap-4 cursor-pointer"
            style={{
              minWidth: 82,
              height: 82,
              backgroundColor: isActive ? "var(--primary-color)" : "unset",
              borderRadius: hovered ? "12px" : "100%",
              transition: "background-color 0.3s",
            }}
          >
            <span className="w-[82px] h-full inline-flex items-center justify-center rounded-full shrink-0">
              <img src={item.icon} alt={item.label} />
            </span>

            <span
              className={`menu-label  text-[var(--font-size-lg)] ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
              style={{ fontSize: "var(--font-size-lg)" }}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default NavMenu;
