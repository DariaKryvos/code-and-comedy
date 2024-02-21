import styles from './Label.module.scss';
import {Text} from "@radix-ui/themes";

interface Props {
    children: string;
}

function LabelAtom(props: Props) {
    return (
        <Text size="5" as="p" weight="bold" className={styles.margin}>{props.children}</Text>
    );
}

export default LabelAtom;
