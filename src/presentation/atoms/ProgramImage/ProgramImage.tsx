
interface Props {
    imageUrl: string;
}

export default function ProgramImage(props: Props) {
    return (
        <div>
          <img src={props.imageUrl} alt="program" />
        </div>
    );
}
