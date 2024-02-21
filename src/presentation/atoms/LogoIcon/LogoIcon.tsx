import styles from './LogoIcon.module.scss';

interface Props {
}

function LogoIcon(_: Props) {
    return (
        <p className={styles.logoIcon}>
            {"code&\ncomedy"}
        </p>
    );
}

export default LogoIcon;
