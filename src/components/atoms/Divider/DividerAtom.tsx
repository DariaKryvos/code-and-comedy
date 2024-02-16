import './DividerAtom.scss'
import { Separator } from '@radix-ui/themes';

interface Props {
}

function DividerAtom(_: Props) {
    return (
        <Separator size={"4"}/>
    );
}

export default DividerAtom;
