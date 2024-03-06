import { Flex } from '@radix-ui/themes'
import { PageLayout } from '~/presentation/layouts/page'
import { ProgramElement } from '~/presentation/molecules/program-element/program-element'
import { getProgram } from '~/utils/data'

export const HomePage = () => {
  const programItems = getProgram()

  return (
    <PageLayout pageTitle="Program">
      <Flex direction="column" gap="4">
        {programItems.map((programItem, index) => (
          <ProgramElement key={index} programItem={programItem} />
        ))}
      </Flex>
    </PageLayout>
  )
}
