interface Props {
  imageUrl: string
  altText: string
}

export default function BannerImage(props: Props) {
  return (
    <div>
      <img
        loading="eager"
        src="Microphone02.jpg"
        alt="Banner"
        style={{ width: '100%' }}
      />
    </div>
  )
}
