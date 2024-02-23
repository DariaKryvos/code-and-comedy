class ButtonData {
  constructor(label: string, onClicked: () => void) {
    this.label = label
    this.onClicked = onClicked
  }

  label: string
  onClicked: () => void
}

export default ButtonData
