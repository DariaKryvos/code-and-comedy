import LogoIcon from '../../atoms/LogoIcon/LogoIcon';
import './TopBarMolecule.scss';
import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom';
import ButtonData from '../../../entities/ButtonData';

interface Props {
    buttons: ButtonData[];
}

function TopBarMolecule(props: Props) {
    let buttons = props.buttons.map((value: ButtonData) => <TextButtonAtom key={value.label.toString()} onClicked={value.onClicked}>{value.label}</TextButtonAtom>);
    return (
        <div className='TopBar'>
            <LogoIcon />
            <div className='Buttons'>
                {buttons}
            </div>
        </div>
    );
}

export default TopBarMolecule;
