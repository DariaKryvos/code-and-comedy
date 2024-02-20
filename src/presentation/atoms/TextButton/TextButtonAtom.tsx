import "./TextButtonAtom.scss";
import { Button } from "@radix-ui/themes";

interface Props {
  children: String;
  onClicked: Function;
}

function TextButtonAtom(props: Props) {
  return (
    <Button
      size={"4"}
      variant='ghost'
      highContrast
      onClick={() => { props.onClicked() }}>
        {props.children}
      </Button>
  );
}

export default TextButtonAtom;
