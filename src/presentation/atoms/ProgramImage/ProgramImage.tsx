
interface Props {
    imageUrl: string;
    altText: string;
}

export default function ProgramImage(props: Props) {
    return (
        <div>
          <img src={props.imageUrl} alt={props.altText} />
        </div>
    );
}
