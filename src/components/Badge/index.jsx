import { Component } from "react";
import "./index.css";

// A small badge used for things like the rating tag on a poster
// or the count number next to "Watch Later" in the header.

class Badge extends Component {
  render() {
    const { text, icon, variant } = this.props;
    const badgeVariant = variant || "rating";

    return (
      <span className={`nxtflix-badge nxtflix-badge-${badgeVariant}`}>
        {icon && <span className="nxtflix-badge-icon">{icon}</span>}
        {text}
      </span>
    );
  }
}

export default Badge;
