import './AnchorMenuMolecule.scss';
import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom';
import ButtonData from "../../../entities/ButtonData.tsx";

interface Props {
    buttons: ButtonData[];
}

function AnchorMenuMolecule(props: Props) {
  let buttons = props.buttons.map((value: ButtonData) => <TextButtonAtom key={value.label.toString()} onClicked={value.onClicked}>{value.label}</TextButtonAtom>);
    return (
        <div className='AnchorMenu'>
            <div className='Buttons'>
                {buttons}
            </div>
        </div>
    );
}

export default AnchorMenuMolecule;
