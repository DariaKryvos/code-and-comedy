import { Container, Heading } from '@radix-ui/themes'
import { PageLayout } from '~/presentation/layouts/page'
import { Card } from '~/presentation/organisms/card/card'
import { getPastEventImages, getTalks } from '~/utils/data'
import styles from './talks.module.scss'
import PastEvents from '~/presentation/organisms/past-events/past-events.tsx'
import { Text } from '~/presentation/atoms/text/text.tsx'
import { Divider } from '~/presentation/atoms/divider/divider.tsx'
import { PageHeader } from '~/presentation/atoms/page-header/page-header.tsx'
import PlaceHolderCard from '~/presentation/atoms/placeholder-card/placeholder-card.tsx'

export const Talks = () => {
  const talks = getTalks()
  {
    /*// Todo: Full release: bring back*/
  }
  // const talksCount = `${talks.length} ${talks.length === 1 ? `talk` : 'talks'}`

  return (
    <PageLayout pageTitle="Comedy">
      {/*// Todo: Full release: bring back*/}
      {/*<PageLayout pageTitle="Program" pageCountTitle={talksCount}>*/}
      <Container className={styles.speakerCard}>
        <section className={styles.speakerContainer}>
          <img
            src={'jan_jaap_van_der_wal_0.jpg'}
            width="200"
            className={styles.speakerImage}
            alt="Image of Jan Jaap van der Wal"
          />

          <div className={styles.speakerText}>
            <Heading as="h2" size="7" className={styles.speakerName}>
              This year's comedy act is
              <span>Jan Jaap van der Wal</span>
            </Heading>

            <Text
              weight="regular"
              size="2"
              className={styles.speakerDescription}
            >
              {`
                <span>Jan Jaap van der Wal is a renowned Dutch comedian celebrated for his sharp wit, observational humor, and charismatic stage presence.</span>
                <span> Jan Jaap has carved a distinctive niche in the comedy scene with his insightful commentary on contemporary culture and politics. With a career spanning over two decades, he is delighting audiences with his hilarious performances on stage, television, and radio.</span>
                <span>Jan Jaap's unique blend of satire and storytelling ensures that each of his shows is a captivating and unforgettable experience.</span>
              `}
            </Text>
            <Text weight="regular" size="2" className={styles.speakerNotes}>
              NB: Jan Jaap his comedy act on Code and Comedy will be in Dutch
            </Text>
          </div>
        </section>
      </Container>

      <Divider />
      <PageHeader title={'Keynote'}></PageHeader>

      <Container className={styles.speakerCard}>
        <section className={styles.speakerContainer}>
          <img
            src={'anonymous.jpg'}
            width="200"
            className={styles.speakerImage}
            alt="Image of a question mark"
          />

          <div className={styles.speakerText}>
            <Heading as="h2" size="7" className={styles.speakerName}>
              Stay tuned for our
              <span>Keynote Speaker</span>
            </Heading>

            <Text
              weight="regular"
              size="2"
              className={styles.speakerDescription}
            >
              {`
              <span>
                To be announced soon ...
              </span>
              `}
            </Text>
          </div>
        </section>
      </Container>

      <Divider />

      <Container size="4">
        <PageHeader title={'Talks'} />
        <ul className={styles.grid}>
          {talks.map((talk, index) => (
            <li key={index} className={styles.gridItem}>
              <Card item={talk} route="talks" />
            </li>
          ))}
          <PlaceHolderCard text={'Stay tuned for more talks...'} />
        </ul>
      </Container>
      <PastEvents images={getPastEventImages()} />
    </PageLayout>
  )
}
