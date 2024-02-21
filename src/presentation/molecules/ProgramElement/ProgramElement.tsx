import LabelAtom from '../../atoms/Label/Label';
import SubLabelAtom from '../../atoms/SubLabel/SubLabel';
import styles from './ProgramElement.module.scss';
import ProgramImage from "../../atoms/ProgramImage/ProgramImage.tsx";

interface Props {
    title: string;
    type: string;
    location: string;
    time: string;
}

function ProgramElement(props: Props) {
    return (
        <div className={styles.programElement}>
            <div className={styles.time}>
                <SubLabelAtom>{props.time}</SubLabelAtom>
            </div>
            <div className={styles.info}>
                <div className={styles.infoData}>
                    <SubLabelAtom>{props.type}</SubLabelAtom>
                    <LabelAtom>{props.title}</LabelAtom>
                </div>
                <div className={styles.infoData}>
                    <SubLabelAtom>Location</SubLabelAtom>
                    <LabelAtom>{props.location}</LabelAtom>
                </div>
            </div>
            <div className={styles.programImage}>
                <ProgramImage/>
            </div>
        </div>
    );
}

export default ProgramElement;
