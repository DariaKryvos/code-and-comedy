import './TextButtonAtom.scss'
import { Button } from '@radix-ui/themes';

interface Props {
  children: String;
}

function TextButtonAtom(props: Props) {
  return (
    <Button size={"4"} variant='ghost' highContrast>{props.children}</Button>
  );
}

export default TextButtonAtom;
