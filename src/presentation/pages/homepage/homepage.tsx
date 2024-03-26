import { Box, Flex, Grid, Heading, Tabs } from '@radix-ui/themes'
import { useMediaQuery } from '@uidotdev/usehooks'
import { PageLayout } from '~/presentation/layouts/page'
import { Card } from '~/presentation/organisms/card/card'
import { getFullProgram, getPastEventImages } from '~/utils/data'
import styles from './homepage.module.scss'
import PastEvents from '~/presentation/organisms/past-events/past-events.tsx'

export const HomePage = () => {
  const isSmallDevice = useMediaQuery('only screen and (max-width: 1024px)')
  const program = getFullProgram()

  return (
    <PageLayout pageTitle="Program">
      {isSmallDevice ? (
        <Tabs.Root defaultValue={program.tracks[0].name}>
          <Tabs.List>
            {program.tracks.map((track, index) => (
              <Tabs.Trigger
                value={track.name}
                className={styles.programTabsTrigger}
                key={track.name + `-tab-${index}`}
              >
                {track.name}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <Box py="4">
            {program.tracks.map((track, index) => (
              <Tabs.Content
                value={track.name}
                key={track.name + `-content-${index}`}
              >
                <Flex direction="column" gap="4">
                  {track.programItems.map((programItem, index) => (
                    <Card
                      item={programItem}
                      route="program"
                      showTypeBadge
                      key={programItem.title + `-small-card-${index}`}
                    />
                  ))}
                </Flex>
              </Tabs.Content>
            ))}
          </Box>
        </Tabs.Root>
      ) : (
        <>
          <Grid
            columns={program.tracks.length.toString()}
            gap={{ initial: '6', md: '8' }}
            mb="4"
          >
            {program.tracks.map((track, index) => (
              <Heading
                as="h4"
                align="center"
                weight="light"
                className={styles.programHeading}
                key={track.name + `-heading-${index}`}
              >
                {track.name}
              </Heading>
            ))}
          </Grid>
          <Grid
            columns={program.tracks.length.toString()}
            gap={{ initial: '6', md: '8' }}
          >
            {program.tracks.map((track, programIndex) => (
              <Flex
                direction="column"
                gap={{ initial: '6', md: '8' }}
                key={track.name + `-track-${programIndex}`}
              >
                {track.programItems.map((programItem, cardIndex) => (
                  <Card
                    item={programItem}
                    route="program"
                    showTypeBadge
                    key={
                      programItem.title +
                      `-big-card-${programIndex}-${cardIndex}`
                    }
                  />
                ))}
              </Flex>
            ))}
          </Grid>
        </>
      )}

      <PastEvents images={getPastEventImages()} />
    </PageLayout>
  )
}
