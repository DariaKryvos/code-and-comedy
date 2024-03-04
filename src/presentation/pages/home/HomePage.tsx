import { Flex } from '@radix-ui/themes'
import { getProgram } from '../../../utils/data.ts'
import { PageLayout } from '../../layouts/page.tsx'
import ProgramElement from '../../molecules/ProgramElement/ProgramElement.tsx'

const HomePage = () => {
  const programItems = getProgram()

  return (
    <PageLayout pageTitle="Program">
      <Flex direction="column" gap="4">
        {programItems.map((programItem, index) => (
          <ProgramElement key={index} {...programItem} />
        ))}
      </Flex>
    </PageLayout>
  )
}

export default HomePage
