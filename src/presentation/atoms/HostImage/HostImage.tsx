import styles from './HostImage.module.scss';
interface Props {
    imageUrl: string | null;
    altText: string;
}

export default function HostImage(props: Props) {
    return (
        <div className={styles.container}>
          <img src={props.imageUrl ? props.imageUrl : "https://via.placeholder.com/150"} alt={props.altText} />
        </div>
    );
}
