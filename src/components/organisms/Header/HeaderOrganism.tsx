import TopBarMolecule from '../../molecules/TopBar/TopBarMolecule';
import AnchorMenuMolecule from '../../molecules/AnchorMenu/AnchorMenuMolecule';
import BannerMolecule from '../../molecules/BannerMolecule/BannerMolecule';
import DividerAtom from '../../atoms/Divider/DividerAtom';
import './HeaderOrganism.scss';

interface Props {
}

function HeaderOrganism(_: Props) {
    return (
        <div className='Header'>
            <TopBarMolecule buttons={["Upcoming","Event Details","Previous"]} />
            <div>
                <BannerMolecule/>
                <AnchorMenuMolecule buttons={["Program","Speakers","Workshops","Venue","Register Now"]}/>
            </div>
            <DividerAtom/>
        </div>
    );
}

export default HeaderOrganism;
