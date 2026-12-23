import { FC, ReactElement } from "react";
import Banner from "./features/Banner";
import Philosophy from "./features/Philosophy";
import Skills from "./features/Skills";
import Highlights from "./features/Highlights";
import Work from "./features/Work";
import Milestones from "./features/Milestones";

/** V1 home page. Each section is its own client component; the page itself renders on the server. */
const Home: FC = (): ReactElement => (
  <>
    <Banner />
    <Philosophy />
    <Skills />
    <Highlights />
    <Work />
    <Milestones />
  </>
);

export default Home;
