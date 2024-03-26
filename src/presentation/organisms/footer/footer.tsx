import { Box, Flex, Separator } from '@radix-ui/themes'
import { Text } from '~/presentation/atoms/text/text'
import { getPartners } from '~/utils/data'
import styles from './footer.module.scss'
import { ExternalLink } from '~/presentation/atoms/external-link/external-link'

export const Footer = () => {
  const partners = getPartners()

  return (
    <footer className={styles.footer}>
      <Separator size="4" className={styles.footerSeparator} />

      <Flex direction={{ initial: 'column', md: 'row' }} justify="between">
        <Box>
          <Text size="6" weight="bold">
            Code&Comedy Event
          </Text>

          <Text size="3" color="#646464">
            Your source for coding and comedy events since 2017
          </Text>
        </Box>

        <Flex
          align={{ initial: 'start', md: 'center' }}
          direction={{ initial: 'column', md: 'row' }}
          gap="4"
          className={styles.footerLogos}
        >
          {partners.map((partner) => (
            <ExternalLink
              url={partner.url}
              title={partner.name}
              key={partner.name}
              className={styles.footerLogosLink}
            >
              <img
                alt={'Logo: ' + partner.name}
                src={partner.image}
                width={partner.name === 'Tobania' ? '75' : '150'}
              />
            </ExternalLink>
          ))}
        </Flex>
      </Flex>
    </footer>
  )
}
