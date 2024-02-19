import TopBarMolecule from '../../molecules/TopBar/TopBarMolecule';
import AnchorMenuMolecule from '../../molecules/AnchorMenu/AnchorMenuMolecule';
import BannerMolecule from '../../molecules/BannerMolecule/BannerMolecule';
import DividerAtom from '../../atoms/Divider/DividerAtom';
import './HeaderOrganism.scss';
import { useNavigate } from "react-router-dom";

interface Props {
}

function HeaderOrganism(_: Props) {
    const navigate = useNavigate();
    return (
        <div className='Header'>
            <TopBarMolecule buttons={[/*"Upcoming","Event Details","Previous"*/]} />
            <div>
                <BannerMolecule/>
                <AnchorMenuMolecule buttons={[
                    {
                        label : "Program",
                        onClicked : () => {navigate("/")},
                    },
                    {
                        label : "Speakers",
                        onClicked : () => {navigate("/Speakers")},
                    },
                    {
                        label : "Workshops",
                        onClicked : () => {navigate("/Workshops")},
                    },
                    {
                        label : "Venue",
                        onClicked : () => {navigate("/Venue")},
                    },
                    {
                        label : "Register",
                        onClicked : () => {navigate("/Register")},
                    },
                    ]}/>
            </div>
            <DividerAtom/>
        </div>
    );
}

export default HeaderOrganism;
