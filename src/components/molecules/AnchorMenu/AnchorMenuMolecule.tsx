import './AnchorMenuMolecule.scss';
import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom';

interface Props {
    buttons: String[];
}

function AnchorMenuMolecule(props: Props) {
    let buttons = props.buttons.map((value: String) => <TextButtonAtom key={value.toString()}>{value}</TextButtonAtom>);
    return (
        <div className='AnchorMenu'>
            <div className='Buttons'>
                {buttons}
            </div>
        </div>
    );
}

export default AnchorMenuMolecule;
