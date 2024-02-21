import styles from "./PageHeader.module.scss";

interface Props {
    subject: string;
}

export default function PageHeader(props: Props) {
    return <span className={styles.pageHeader}>{props.subject}</span>
}
