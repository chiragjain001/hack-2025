import React from "react";
import classNames from "classnames";
import { Link } from "react-router-dom";
import Image from "../../elements/Image.jsx";
import logo from "../../../../../../logooo-removebg-preview.png";

const Logo = ({ className, ...props }) => {
  const classes = classNames("brand", className);

  return (
    <div {...props} className={classes} style={{ paddingTop: '20px' }}>
      <h1 className="m-0">
        <Link to="/">
          <Image
            src={logo}
            alt="Chandrika Logo"
            width={200}
            height={150}
          />
        </Link>
      </h1>
    </div>
  );
};

export default Logo;
