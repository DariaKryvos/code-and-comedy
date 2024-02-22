import {useLocation} from "react-router-dom";


export default function ProgramItem() {
    const location = useLocation();
    const { program } = location.state || {};

    return (
        <div>
            <h1>{program.slug}</h1>
            <p>{program.time}</p>
            <p>{program.description}</p>
        </div>
    );
}
