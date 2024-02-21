import styles from './ProgramImage.module.scss';

interface Props {
    imageUrl: string;
    altText: string;
}

export default function ProgramImage(props: Props) {
    return (
        <div className={styles.container}>
          <img src={props.imageUrl} alt={props.altText} className={styles.image} />
        </div>
    );
}
