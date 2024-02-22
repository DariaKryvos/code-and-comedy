import LabelAtom from '../../atoms/Label/Label';
import SubLabelAtom from '../../atoms/SubLabel/SubLabel';
import styles from './ProgramElement.module.scss';
import ProgramImage from "../../atoms/ProgramImage/ProgramImage.tsx";
import HostImage from "../../atoms/HostImage/HostImage.tsx";
import {Badge} from "@radix-ui/themes";
import DividerAtom from "../../atoms/Divider/DividerAtom.tsx";
import {useNavigate} from "react-router-dom";
import TextButtonAtom from "../../atoms/TextButton/TextButtonAtom.tsx";
import SolidTextButtonAtom from "../../atoms/SolidTextButton/SolidTextButtonAtom.tsx";

interface Props {
    title: string;
    type: string;
    location: string;
    time: string;
    programImage: string;
    slug?: string;
    description?: string;
    host: {
        name: string;
        image: string;
    } | null;
}

function ProgramElement(props: Props) {
    const { title, type, location, time, programImage, slug, host} = props;
    const navigate = useNavigate();

    function handleNavigation() {
        if (slug) {
            navigate('/program/' + slug, { state: { program: props } })
        }
    }

    return (
        <div className={styles.programElement}>
            <Badge size="2" variant="soft" radius="small" color="gray">
                <span className={styles.time}>{time}</span>
            </Badge>

            <div className={styles.info}>
                <div>
                    <Badge size="1" variant="soft" color="orange" radius="medium">{type}</Badge>
                </div>
                <div className={styles.programContainer}>
                    <LabelAtom>{title}</LabelAtom>
                </div>
                <div className={styles.locationContainer}>
                    <SubLabelAtom>{location}</SubLabelAtom>
                </div>

                {host && (
                    <div className={styles.hostWrapper}>
                        <DividerAtom />
                        <div className={styles.hostInfo}>
                            <HostImage imageUrl={host.image} altText={host.name} />
                            <SubLabelAtom size="3">{host.name}</SubLabelAtom>
                            <div className={styles.infoButtonWrapper}>
                               <SolidTextButtonAtom onClicked={() => handleNavigation()} >Read more</SolidTextButtonAtom>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className={styles.programImageWrapper}>
                <ProgramImage imageUrl={programImage} altText={title} />
            </div>
        </div>
    );
}

export default ProgramElement;
