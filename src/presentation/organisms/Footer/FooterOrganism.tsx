import styles from './FooterOrganism.module.scss';
import SubLabelAtom from "../../atoms/SubLabel/SubLabel.tsx";
import LabelAtom from "../../atoms/Label/Label.tsx";

export default function FooterOrganism() {
    return (
        <div>
            <footer className={styles.footer}>
                <div className={styles.footerItem}>
                    <LabelAtom>Code&Comedy Event</LabelAtom>
                    <SubLabelAtom>Your source for coding and comedy events since 2022.</SubLabelAtom>
                </div>
                <div className={styles.footerItem}>
                    <ul>
                        <li>Help</li>
                        <li>FAQ</li>
                        <li>Contact Us</li>
                    </ul>
                </div>
            </footer>
        </div>
    );
}
