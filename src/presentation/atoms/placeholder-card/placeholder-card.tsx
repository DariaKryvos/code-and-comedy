import { Card as BaseCard } from '@radix-ui/themes'
import { Flex } from '@radix-ui/themes'

type Props = {
  text?: string
}

export default function PlaceHolderCard({
  text = 'Stay tuned for more...',
}: Props) {
  return (
    <BaseCard>
      <Flex align={'center'} justify={'center'} height={'100%'}>
        <span>{text}</span>
      </Flex>
    </BaseCard>
  )
}
