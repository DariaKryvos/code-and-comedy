import styles from './ProgramOrganism.module.scss';
import ProgramElement from "../../molecules/ProgramElement/ProgramElement.tsx";

const ProgramContent = [
  {
    title: 'Jokes and fun',
    location: 'Amsterdam',
    time: '15-6-2024'
  },
  {
    title: 'Not so funny jokes',
    location: 'Amsterdam',
    time: '15-6-2024'
  },
  {
    title: 'Hello world',
    location: 'Utrecht',
    time: '15-6-2024'
  },
  {
    title: 'Allesgoed',
    location: 'Den Haag',
    time: '15-6-2024'
  },
  {
    title: 'Turtles and stuff',
    location: 'Utrecht',
    time: '15-6-2024'
  },
];

export default function ProgramOrganism() {

  return (
    <section className={styles.program}>
      <h1>Program</h1>
      {ProgramContent.map((item, i) => (
        <ProgramElement key={i} title={item.title} location={item.location} time={item.time} />
      ))}
    </section>
  );
}
