import {
  GitHubLogoIcon,
  GlobeIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from '@radix-ui/react-icons'
import { Social } from '~/types/common'
import { ExternalLink } from '../external-link/external-link'
import styles from './social-link.module.scss'

type SocialLinkProps = {
  social: Social
}

export const SocialLink = ({ social }: SocialLinkProps) => (
  <ExternalLink url={social.url} className={styles.socialLink}>
    <span className={styles.socialLinkIcon}>
      {social.iconName === 'GitHub' && <GitHubLogoIcon />}
      {social.iconName === 'Twitter' && <TwitterLogoIcon />}
      {social.iconName === 'LinkedIn' && <LinkedInLogoIcon />}
      {social.iconName === 'Website' && <GlobeIcon />}
    </span>

    <span className={styles.socialLinkText}>{social.iconName}</span>
  </ExternalLink>
)
