import LabelAtom from '../../atoms/Label/Label';
import SubLabelAtom from '../../atoms/SubLabel/SubLabel';
import styles from './ProgramElement.module.scss';
import ProgramImage from "../../atoms/ProgramImage/ProgramImage.tsx";
import HostImage from "../../atoms/HostImage/HostImage.tsx";
import {Badge} from "@radix-ui/themes";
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
            <div>
                <Badge size="2" variant="soft" radius="small" color="gray">
                    12:30 - 13.40
                </Badge>
            </div>

            <div className={styles.info}>
                <div>
                    <Badge size="1" variant="soft" color="orange" radius="medium">{props.type}</Badge>
                </div>
                <div className={styles.programContainer}>
                    <LabelAtom>{props.title}</LabelAtom>
                </div>
                <div className={styles.locationContainer}>
                    <SubLabelAtom>{props.location}</SubLabelAtom>
                </div>

                {props.host && (
                    <div className={styles.hostWrapper}>
                        <DividerAtom />
                        <div className={styles.hostInfo}>
                            <HostImage imageUrl={props.host.image} altText={props.host.name} />
                            <SubLabelAtom size="3">{props.host.name}</SubLabelAtom>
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
