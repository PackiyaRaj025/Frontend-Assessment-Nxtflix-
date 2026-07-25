import { Component } from "react";
import "./index.css";

//   text -> the label shown on the button
//   icon -> an optional icon element shown before the text
//   onClick -> function called when the button is clicked
//   type -> "primary" | "secondary" | "outline" 
//   disabled -> true/false to disable the button
class Button extends Component {
  render() {
    const { text, icon, onClick, type, disabled } = this.props;
    const buttonType = type || "primary";

    return (
      <button
        className={`nxtflix-button nxtflix-button-${buttonType}`}
        onClick={onClick}
        disabled={disabled}
        type="button"
      >
        {icon && <span className="nxtflix-button-icon">{icon}</span>}
        <span>{text}</span>
      </button>
    );
  }
}

export default Button;
