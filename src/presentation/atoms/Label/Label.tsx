import styles from './Label.module.scss';

interface Props {
    children: string;
}

function LabelAtom(props: Props) {
    return (
        <p className={styles.label}>{props.children}</p>
    );
}

export default LabelAtom;
