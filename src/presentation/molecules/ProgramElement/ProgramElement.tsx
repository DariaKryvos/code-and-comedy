import LabelAtom from '../../atoms/Label/Label';
import SubLabelAtom from '../../atoms/SubLabel/SubLabel';
import styles from './ProgramElement.module.scss';
import ProgramImage from "../../atoms/ProgramImage/ProgramImage.tsx";
import HostImage from "../../atoms/HostImage/HostImage.tsx";
import DividerAtom from "../../atoms/Divider/DividerAtom.tsx";

interface Props {
    title: string;
    type: string;
    location: string;
    time: string;
    programImage: string;
    host: {
        name: string;
        image: string;
    } | null;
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
                {props.host && (
                    <div className={styles.hostContainer}>
                        <DividerAtom />
                        <div className={styles.host}>
                            <HostImage imageUrl={props.host.image} altText={props.host.name} />
                            <LabelAtom>{props.host.name}</LabelAtom>
                        </div>
                    </div>
                )}
            </div>
            <div className={styles.programImageWrapper}>
                <ProgramImage imageUrl={props.programImage} altText={props.title} />
            </div>
        </div>
    );
}

export default ProgramElement;
