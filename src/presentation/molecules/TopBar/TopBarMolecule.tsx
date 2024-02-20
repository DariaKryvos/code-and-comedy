import LogoIcon from '../../atoms/LogoIcon/LogoIcon';
import './TopBarMolecule.scss';
import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom';

interface Props {
    buttons: String[];
}

function TopBarMolecule(props: Props) {
    let buttons = props.buttons.map((value: String) => <TextButtonAtom key={value.toString()}>{value}</TextButtonAtom>);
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
