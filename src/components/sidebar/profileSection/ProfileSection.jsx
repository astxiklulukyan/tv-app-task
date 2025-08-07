const ProfileSection = ({ hovered, userData }) => {
  return (
    <div
      className={`flex items-center gap-5 min-h-[82px] mb-5 menu-label ${
        hovered ? "opacity-100" : "opacity-0"
      }`}
    >
      <img src={userData.img} class="w-[82px] h-[82px] rounded-full" />
      <span className="font-bold text-[var(--font-size-h2)]">
        {userData.firstName}
      </span>
    </div>
  );
};

export default ProfileSection;
