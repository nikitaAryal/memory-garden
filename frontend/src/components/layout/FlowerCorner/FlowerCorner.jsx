import "./FlowerCorner.css";

import lilyLight from "../../../assets/flowers/lily-light.png";
import lilyDark from "../../../assets/flowers/lily-dark.png";

function FlowerCorner({ position }) {

    const flower =
        position === "top-left"
            ? lilyLight
            : lilyDark;

    return (

        <img
            src={flower}
            alt="Lily"
            className={`flower-corner ${position}`}
        />

    );

}

export default FlowerCorner;