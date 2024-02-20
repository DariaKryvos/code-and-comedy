import LabelAtom from '../../atoms/Label/Label';
import SubLabelAtom from '../../atoms/SubLabel/SubLabel';
import styles from './ProgramElement.module.scss';

interface Props {
    title: string;
    location: string;
    time: string;
}

function ProgramElement(props: Props) {
    return (
        <div className={styles.programElement}>
            <div className={styles.time}>
                <LabelAtom>{props.time}</LabelAtom>
            </div>
            <div className={styles.content}>
                <LabelAtom>{props.title}</LabelAtom>
                <SubLabelAtom>{props.location}</SubLabelAtom>
            </div>
        </div>
    );
}

export default ProgramElement;
