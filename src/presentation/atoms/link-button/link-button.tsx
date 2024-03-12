import styles from './link-button.module.scss'
import { Button } from '@radix-ui/themes'

type LinkButton = {
  url: string
  linkButtonClass?: string
}

export const LinkButton = (props: LinkButton) => {
  return (
    <div className={styles.button}>
      <Button variant="solid" className={props.linkButtonClass} asChild>
        <a href={props.url} target="_blank" className={styles.buttonCta}>
          Join Event
        </a>
      </Button>
    </div>
  )
}
