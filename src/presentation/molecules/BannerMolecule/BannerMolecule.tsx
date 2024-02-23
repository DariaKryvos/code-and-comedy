import AnchorMenuMolecule from '../AnchorMenu/AnchorMenuMolecule'
import './BannerMolecule.scss'
import { useNavigate } from 'react-router-dom'

function BannerMolecule() {
  const navigate = useNavigate()

  return (
    <div className="Banner">
      <img src="src/assets/img/Microphone.png" alt="Banner" />

      <AnchorMenuMolecule
        buttons={[
          {
            label: 'Program',
            onClicked: () => {
              navigate('/')
            },
          },
          {
            label: 'Speakers',
            onClicked: () => {
              navigate('/Speakers')
            },
          },
          {
            label: 'Workshops',
            onClicked: () => {
              navigate('/Workshops')
            },
          },
          {
            label: 'Venue',
            onClicked: () => {
              navigate('/Venue')
            },
          },
          {
            label: 'Register',
            onClicked: () => {
              navigate('/Register')
            },
          },
        ]}
      />
    </div>
  )
}

export default BannerMolecule
