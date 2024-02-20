import TopBarMolecule from "../../molecules/TopBar/TopBarMolecule";
import BannerMolecule from "../../molecules/BannerMolecule/BannerMolecule";
import DividerAtom from "../../atoms/Divider/DividerAtom";
import "./HeaderOrganism.scss";

interface Props {}

function HeaderOrganism(_: Props) {
  return (
    <div className="page">

      <div className="header">
        <TopBarMolecule buttons={["Upcoming", "Event Details", "Previous"]} />
        <div>
          <BannerMolecule />
        </div>
        <DividerAtom />
      </div>
    </div>
  );
}

export default HeaderOrganism;
