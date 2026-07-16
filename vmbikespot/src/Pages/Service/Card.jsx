import { serviceCard } from "../Data";
import "../Common/Common.css";

const Card = () => {
  return (
    <>
      <div className="innerCard">
        {serviceCard.map((value) => {
          return (
            <div className="cards" key={value.id}>
              {<value.icon style={{ fontSize: 35, fontWeight: 900 }} />}
              <div>{value.label}</div>
              <div>{value.content}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Card;
