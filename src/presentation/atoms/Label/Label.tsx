interface Props {
    children: String;
}

function LabelAtom(props: Props) {
    return (
        <p className="label">{props.children}</p>
    );
}

export default LabelAtom;
