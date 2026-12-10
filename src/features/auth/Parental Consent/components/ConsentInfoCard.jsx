import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleInfo,
  faSliders,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";

function ConsentInfoCard({ icon, title, description }) {
    return (
        <div className="info-card">
            <div className="info-card__header">
                <FontAwesomeIcon icon={icon} aria-hidden="true" />
                <h3>{title}</h3>
            </div>
            <p>{description}</p>
        </div>
    );
}

export default ConsentInfoCard;