import styles from './SubLabel.module.scss';

interface Props {
  children: string;
}

function SubLabelAtom(props: Props) {
  return (
    <p className={styles.subLabel}>{props.children}</p>
  );
}

export default SubLabelAtom;
