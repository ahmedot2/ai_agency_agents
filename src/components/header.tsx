import { Logo } from "./logo";

export function Header() {
  return (
    <header className="absolute top-0 left-0 z-50 p-4 sm:p-6 lg:p-8">
      <Logo />
    </header>
  );
}
