import {useLocation} from "react-router-dom";
import IProgramItem from "../../../interface/IProgramItem.tsx";


export default function ProgramItem() {
    const location = useLocation();
    const program = location.state.program as IProgramItem;

    return (
        <div>
            <h1>{program.slug}</h1>
            <p>{program.time}</p>
            <p>{program.description}</p>
        </div>
    );
}
