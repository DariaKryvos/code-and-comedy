interface Props {
    imageUrl: string | null;
}

export default function HostImage(props: Props) {
    return (
        <div>
          <img src={props.imageUrl ? props.imageUrl : "https://via.placeholder.com/150"} alt="program" />
        </div>
    );
}
