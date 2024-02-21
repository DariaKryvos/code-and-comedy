import styles from './SubLabel.module.scss';

interface Props {
  children: string;
}

function SubLabelAtom(props: Props) {
  return (
    <span className={styles.subLabel}>{props.children}</span>
  );
}

export default SubLabelAtom;
