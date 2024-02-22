import { Button } from "@radix-ui/themes";

interface Props {
    children: string;
    onClicked: () => void;
}

export default function SquareButtonAtom(props: Props) {
    return (
        <Button
            size={"3"}
            variant='ghost'
            onClick={() => { props.onClicked() }}>
            {props.children}
        </Button>
    );
}
