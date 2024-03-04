import { Container } from '@radix-ui/themes'
import { ReactNode } from 'react'
import { PageHeader } from '../atoms/page-header/page-header'
import FooterOrganism from '../organisms/footer/footer'
import HeaderOrganism from '../organisms/Header/HeaderOrganism'
import styles from './page.module.scss'

type PageLayoutProps = {
  children: ReactNode
  pageTitle: string
  pageCountTitle?: string
}

export const PageLayout = ({
  children,
  pageTitle,
  pageCountTitle,
}: PageLayoutProps) => (
  <>
    <HeaderOrganism imageUrl={'Microphone02.jpg'} altText="Banner" />

    <Container size="4" className={styles.page}>
      <PageHeader title={pageTitle} countTitle={pageCountTitle} />

      {children}
    </Container>

    <FooterOrganism />
  </>
)
