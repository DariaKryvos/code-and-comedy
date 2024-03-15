import { Button, Responsive } from '@radix-ui/themes'
import { ExternalLink } from '~/presentation/atoms/external-link/external-link'
import styles from './link-button.module.scss'

type LinkButton = {
  url: string
  size?: Responsive<'1' | '2' | '3' | '4'>
}

export const LinkButton = ({ url, size = '3' }: LinkButton) => (
  <Button variant="solid" size={size} asChild>
    <ExternalLink url={url} className={styles.buttonCta}>
      Join Event
    </ExternalLink>
  </Button>
)
