import "../index.css";
import one from "../assets/1.png";
import two from "../assets/2.png";
import three from "../assets/3.png";
import four from "../assets/4.png";
import arrow from "../assets/arrow-right.svg";

const Active = ({ number, title,  description,isActive,onClick}) => {

  return (
    <div className={`active ${!isActive?"default-active":""}`} onClick={onClick}>
      <div className="icons">
        <img
          src={one}
          width={75}
          height={75}
          style={{ transform: "rotate(-16.67deg)" }}
        ></img>
        <img
          src={two}
          width={75}
          height={75}
          style={{
            transform: "rotate(7.22deg)",
            filter:
              "drop-shadow(0px 9.76px 29.27px rgba(16, 24, 40, 0.10)) drop-shadow(0px 9.76px 29.27px rgba(16, 24, 40, 0.05))",
          }}
        ></img>
        <img src={three} width={75} height={75}></img>
        <img
          src={four}
          width={75}
          height={75}
          style={{ transform: "rotate(12.61deg)" }}
        ></img>
      </div>
      <button>
        View all Courses
        <img
          src={arrow}
          style={{ width: "20px", height: "20px", color: "red" }}
        />
      </button>
      <div className={` ${!isActive?"default-info":"info"}`}>
        <div className="number">{number}<div className="plus">+</div></div>
        <div className={`${!isActive?"default-text-2":"text-2"}`}>
          <div>{title}</div>
          <div dangerouslySetInnerHTML={{ __html: description }}>
            
          </div>
        </div>
      </div>
      
      <div className={`${!isActive?"default-ellipse-6":"ellipse-6"}`}></div>
    </div>
  );
};

export default Active;
