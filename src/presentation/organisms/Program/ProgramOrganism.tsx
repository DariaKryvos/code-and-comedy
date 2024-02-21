import styles from './ProgramOrganism.module.scss';
import ProgramElement from "../../molecules/ProgramElement/ProgramElement.tsx";
import PageHeader from "../../atoms/PageHeader/PageHeader.tsx";

const ProgramContent = [
  {
    title: 'Walk In',
    type: 'Kickoff',
    location: 'Place - Ground F',
    time: '12:00 - 13:00',
    programImage: 'https://via.placeholder.com/150',
    host: null,
  },
  {
    title: 'Dealing with funny bugs in my code',
    type: 'Workshop',
    location: 'Place - Ground F',
    time: '13:00 - 14:00',
    programImage: 'https://via.placeholder.com/150',
    host: {
        name: 'John Doe',
        image: '/fallback-avatar.jpg'
    },
    slug: 'dealing-with-funny-bugs-in-my-code',
    description: 'This workshop will teach you how to deal with funny bugs in your code. It will make you laugh, cry and laugh again.'
  },
  {
    title: 'Coming up with funny jokes in code reviews',
    type: 'Workshop',
    location: 'Place - Ground F',
    time: '14:00 - 15:00',
    programImage: 'https://via.placeholder.com/150',
    host: {
        name: 'Jane Doe',
        image: '/fallback-avatar.jpg'
    },
    slug: 'coming-up-with-funny-jokes-in-code-reviews',
    description: 'This workshop will teach you how to come up with funny jokes in code reviews. It will make you laugh, cry and laugh again.'
  },
  {
    title: 'The funniest speech',
    type: 'Keynote',
    location: 'Place - Ground F',
    time: '15:00 - 17:00',
    programImage: 'https://via.placeholder.com/150',
    host: {
        name: 'John van der Doe',
        image: '/fallback-avatar.jpg'
    },
    slug: 'the-funniest-speech',
    description: 'This is the funniest speech you will ever hear. It will make you laugh, cry and laugh again.'
  },
  {
    title: 'Drinks and music',
    type: 'Closing',
    location: 'Place - Ground F',
    time: '17:00 - 18:30',
    programImage: 'https://via.placeholder.com/150',
    host: null,
  },
];

export default function ProgramOrganism() {

  return (
    <section className={styles.program}>
      <PageHeader subject="Program" />
      <div className={styles.elements}>
        {ProgramContent.map((item, i) => (
          <ProgramElement
              key={i}
              title={item.title}
              location={item.location}
              time={item.time}
              type={item.type}
              host={item.host}
              programImage={item.programImage}
          />
        ))}
      </div>
    </section>
  );
}
