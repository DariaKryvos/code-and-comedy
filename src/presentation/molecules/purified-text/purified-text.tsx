import purify from 'dompurify'
// Todo: change this to use html-react-parser

type props = {
  text: string
}

export default function PurifiedText(props: props) {
  return (
    <span
      className={'importedTextFormat'}
      dangerouslySetInnerHTML={{
        // @ts-expect-error - ES - sanitize property not recognized
        __html: purify.sanitize(props.text, { sanitize: true }),
      }}
    />
  )
}
