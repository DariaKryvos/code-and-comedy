import styles from './FooterOrganism.module.scss';
import SubLabelAtom from "../../atoms/SubLabel/SubLabel.tsx";
import LabelAtom from "../../atoms/Label/Label.tsx";
import {useNavigate} from "react-router-dom";

export default function FooterOrganism() {
    const navigate = useNavigate();

    return (
        <div>
            <footer className={styles.footer}>
                <div className={styles.footerItem}>
                    <LabelAtom>Code&Comedy Event</LabelAtom>
                    <SubLabelAtom>Your source for coding and comedy events since 2022</SubLabelAtom>
                </div>
                <div className={styles.footerItem}>
                    <ul>
                        <li onClick={() => navigate('/help')}>Help</li>
                        <li onClick={() => navigate('/faq')}>FAQ</li>
                        <li onClick={() => navigate('/contact')}>Contact Us</li>
                    </ul>
                </div>
            </footer>
        </div>
    );
}
