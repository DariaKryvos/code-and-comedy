import { Box, Flex, Grid, Heading, Tabs } from '@radix-ui/themes'
import { useMediaQuery } from '@uidotdev/usehooks'
import { PageLayout } from '~/presentation/layouts/page'
import { Card } from '~/presentation/organisms/card/card'
import { getFullProgram } from '~/utils/data'
import styles from './homepage.module.scss'

export const HomePage = () => {
  const isSmallDevice = useMediaQuery('only screen and (max-width: 1024px)')
  const program = getFullProgram()

  return (
    <PageLayout pageTitle="Program">
      {isSmallDevice ? (
        <Tabs.Root defaultValue={program.tracks[0].name}>
          <Tabs.List>
            {program.tracks.map((track) => (
              <Tabs.Trigger
                value={track.name}
                className={styles.programTabsTrigger}
              >
                {track.name}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <Box py="4">
            {program.tracks.map((track) => (
              <Tabs.Content value={track.name}>
                <Flex direction="column" gap="4">
                  {track.programItems.map((programItem) => (
                    <Card item={programItem} route="program" showTypeBadge />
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
            {program.tracks.map((track) => (
              <Heading
                as="h4"
                align="center"
                weight="light"
                className={styles.programHeading}
              >
                {track.name}
              </Heading>
            ))}
          </Grid>
          <Grid
            columns={program.tracks.length.toString()}
            gap={{ initial: '6', md: '8' }}
          >
            {program.tracks.map((track) => (
              <Flex direction="column" gap={{ initial: '6', md: '8' }}>
                {track.programItems.map((programItem) => (
                  <Card item={programItem} route="program" showTypeBadge />
                ))}
              </Flex>
            ))}
          </Grid>
        </>
      )}
    </PageLayout>
  )
}
