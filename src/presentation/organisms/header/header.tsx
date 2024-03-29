import { Divider } from '~/presentation/atoms/divider/divider'
import { BannerMolecule } from '~/presentation/molecules/banner/banner.tsx'
import { TopBar } from '~/presentation/molecules/top-bar/top-bar.tsx'
import styles from './header.module.scss'

interface Props {
  imageUrl: string
  altText: string
}

function Header(props: Props) {
  return (
    <div>
      <TopBar />
      <div>
        <BannerMolecule imageUrl={props.imageUrl} altText={props.altText} />
      </div>
      <div className={styles.topDivider}>
        <Divider />
      </div>
    </div>
  )
}

export default Header
