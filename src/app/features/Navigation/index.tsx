"use client";

import { FC, ReactElement } from "react";
import MobileMenu from "./components/MobileMenu";
import NavRail from "./components/NavRail";
import useNavigation from "./useNavigation";

/**
 * Site navigation for the V1 pages: an icon rail on the right from lg, a
 * floating menu button with a full-screen menu below it. Both render from the
 * same state, so they always agree on the items and the active one; CSS shows
 * one or the other, so no viewport check runs during render.
 */
const Navigation: FC = (): ReactElement => {
  const navigation = useNavigation();

  return (
    <>
      <NavRail {...navigation} />
      <MobileMenu {...navigation} />
    </>
  );
};

export default Navigation;
