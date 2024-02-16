import LabelAtom from '../../atoms/Label/Label';
import SubLabelAtom from '../../atoms/SubLabel/SubLabel';
import './ProgramElement.scss';

interface Props {
    title: String;
    location: String;
    time: String;
}

function ProgramElement(props: Props) {
    return (
        <div className='programElement'>
            <div className='time'>
                <LabelAtom>{props.time}</LabelAtom>
            </div>
            <div className='content'>
                <LabelAtom>{props.title}</LabelAtom>
                <SubLabelAtom>{props.location}</SubLabelAtom>
            </div>
        </div>
    );
}

export default ProgramElement;
