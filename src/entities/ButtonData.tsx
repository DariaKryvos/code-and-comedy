class ButtonData {
    constructor(label : string, onClicked : Function) {
      this.label = label;
      this.onClicked = onClicked;
    }

    label: string;
    onClicked: Function;
  }
  
  export default ButtonData;