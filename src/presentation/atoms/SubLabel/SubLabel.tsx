interface Props {
  children: String;
}

function SubLabelAtom(props: Props) {
  return (
    <p className="subLabel">{props.children}</p>
  );
}

export default SubLabelAtom;
