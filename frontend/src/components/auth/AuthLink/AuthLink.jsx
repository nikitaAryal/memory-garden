import "./AuthLink.css";
import { Link } from "react-router-dom";

function AuthLink({ text, linkText, to }) {

    return (

        <div className="auth-link">

            <span>{text} </span>

            <Link to={to}>
                {linkText}
            </Link>

        </div>

    );

}

export default AuthLink;