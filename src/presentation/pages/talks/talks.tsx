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
          <img src="jan_jaap_van_der_wal_0.jpg" className={styles.speakerImage} alt="Image of Jan Jaap van der Wal" />

          <div className={styles.speakerText}>
            <Heading as="h2" size="7" className={styles.speakerName}>
              This year's comedy act is
              <span>Jan Jaap van der Wal</span>
            </Heading>

            <Text weight="regular" size="2" className={styles.speakerDescription}>
              {`
                <span>Jan Jaap van der Wal is a renowned Dutch comedian celebrated for his sharp wit, observational humor, and charismatic stage presence.</span>
                <span> Jan Jaap has carved a distinctive niche in the comedy scene with his insightful commentary on contemporary culture and politics. With a career spanning over two decades, he is delighting audiences with his hilarious performances on stage, television, and radio.</span>
                <span>Jan Jaap's unique blend of satire and storytelling ensures that each of his shows is a captivating and unforgettable experience.</span>
              `}
            </Text>

            <Text weight="regular" size="2" className={styles.speakerNotes}>
              NB: Jan Jaap's comedy act will be in Dutch.
            </Text>
          </div>
        </section>
      </Container>

      <Divider />

      <PageHeader title={'Keynote'}></PageHeader>

      <Container className={styles.speakerCard}>
        <section className={styles.speakerContainer}>
          <img src="jan-depping.jpg" className={styles.speakerImage} alt="Image of Jan Depping" />

          <div className={styles.speakerText}>
            <Heading as="h2" size="7" className={styles.speakerName} mb="4">
              This year's keynote speaker is<span>Jan Depping</span>
            </Heading>

            <Heading as="h3" size="4" mb="4">
              Me, Myself and AI
            </Heading>

            <Heading as="h4" size="2">
              Bio
            </Heading>

            <Text weight="regular" size="2" className={styles.speakerDescription}>
              {`
                <span>
                  For over 18 years, Jan has been assisting organizations in developing their technology strategy. 
                  In his role as a Technology Strategist, he is instrumental in Microsoft Azure cloud solutions and 
                  is involved in projects related to AI, ESG, GDPR/AVG, and business transformation. 
                  Jan can tell you everything about the latest developments in the cloud field and their impact on people and processes.
                </span>
              `}
            </Text>

            <Heading as="h4" size="2" mt="4">
              Talk description
            </Heading>

            <Text weight="regular" size="2" className={styles.speakerDescription}>
              {`
                <span>
                  AI is here and now, and it's all around us. From the way we communicate to the way we do business, 
                  AI is influencing every aspect of our lives. But what does this mean for us, as individuals and as a society? 
                  How can we ensure that we use AI in an ethical and responsible manner? 
                  And how can we ensure that we don't fall behind in this rapidly changing world?
                </span>
              `}
            </Text>

            <Text weight="regular" size="2" className={styles.speakerDescription}>
              {`
                <span>These are some of the questions we will try to answer. I look forward to exploring this with you.</span>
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
