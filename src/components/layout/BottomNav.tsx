import { NavLink } from "react-router-dom";
import { Compass, Heart, Plus, UserRound } from "lucide-react";

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      <NavLink to="/" end>
        <Compass />
        Browse
      </NavLink>
      <NavLink to="/saved">
        <Heart />
        Saved
      </NavLink>
      <NavLink to="/post">
        <Plus />
        Post
      </NavLink>
      <NavLink to="/mine">
        <UserRound />
        Mine
      </NavLink>
    </nav>
  );
}
