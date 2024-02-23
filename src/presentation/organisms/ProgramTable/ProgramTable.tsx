import ProgramElement from '../../molecules/ProgramElement/ProgramElement'

interface childrenProps {
  title: string
  location: string
  time: string
}

interface Props {
  elements: Array<childrenProps>
}

function ProgramTable(props: Props) {
  const childElements = props.elements.map((value, index) => {
    return (
      <li key={`ProgramElement_${index}`}>
        <ProgramElement
          location={value.location}
          time={value.time}
          title={value.title}
        />
      </li>
    )
  })

  return <ul>{childElements}</ul>
}

export default ProgramTable
