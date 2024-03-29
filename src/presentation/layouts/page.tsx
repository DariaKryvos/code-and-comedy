import { Container } from '@radix-ui/themes'
import { ReactNode } from 'react'
import { PageHeader } from '~/presentation/atoms/page-header/page-header'
import HeaderOrganism from '~/presentation/organisms/Header/HeaderOrganism'
import { Footer } from '~/presentation/organisms/footer/footer'
import styles from './page.module.scss'
import RouteAnimation from '~/presentation/molecules/route-animation/route-animation.tsx'

type PageLayoutProps = {
  children: ReactNode
  pageTitle: string
  pageCountTitle?: string
  pageBannerImage?: string
}

export const PageLayout = ({
  children,
  pageTitle,
  pageCountTitle,
  pageBannerImage,
}: PageLayoutProps) => (
  <>
    <HeaderOrganism
      imageUrl={pageBannerImage ?? '/banners/Banner04.jpg'}
      altText="Banner"
    />

    <Container size="4" className={styles.page}>
      <PageHeader title={pageTitle} countTitle={pageCountTitle} />
      <RouteAnimation>{children}</RouteAnimation>
    </Container>

    <Footer />
  </>
)
