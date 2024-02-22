import ProgramOrganism from "../../organisms/Program/ProgramOrganism.tsx";
import HeaderOrganism from "../../organisms/Header/HeaderOrganism.tsx";
import FooterOrganism from "../../organisms/Footer/FooterOrganism.tsx";

function HomePage() {
  return (
    <div>
      <header>
        <HeaderOrganism/>
      </header>
        <ProgramOrganism />
        <FooterOrganism />
    </div>
  );
}

export default HomePage;
