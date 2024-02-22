import { Button } from "@radix-ui/themes";

interface Props {
    children: string;
    onClicked: () => void;
}

export default function SolidTextButtonAtom(props: Props) {
    return (
        <Button
            size={"3"}
            variant='solid'
            color='orange'
            onClick={() => { props.onClicked() }}>
            {props.children}
        </Button>
    );
}
