import Navigation from "@/app/_components/Navigation";
import Logo from "@/app/_components/Logo";
//  max-w-7xl mx-auto
function Header() {
  return (
    <header className="border-b border-primary-900 px-8 py-5">
      <div className="flex justify-between items-center ">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
