interface Props {
  imageUrl: string
  altText: string
}

export default function BannerImage(props: Props) {
  return (
    <div>
      <img
        loading="eager"
        src={props.imageUrl}
        alt={props.altText}
        width="100%"
      />
    </div>
  )
}
