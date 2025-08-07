const BottomMenu = ({ bottomMenuItems, hovered }) => {
  return (
    <>
      {bottomMenuItems.map((item, index) => (
        <a
          key={index}
          className="flex items-center gap-4 cursor-pointer mt-[24px] ml-[38px]"
        >
          <span
            className={`menu-label uppercase font-bold text-[var(--text-color-secondary)] ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          >
            {item.label}
          </span>
        </a>
      ))}
    </>
  );
};

export default BottomMenu;
