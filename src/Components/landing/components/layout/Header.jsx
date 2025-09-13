import React, { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import Logo from "./partials/Logo.jsx";

const propTypes = {
  navPosition: PropTypes.string,
  hideNav: PropTypes.bool,
  hideSignin: PropTypes.bool,
  bottomOuterDivider: PropTypes.bool,
  bottomDivider: PropTypes.bool,
};

const defaultProps = {
  navPosition: "",
  hideNav: false,
  hideSignin: false,
  bottomOuterDivider: false,
  bottomDivider: false,
};

const Header = ({
  className,
  navPosition,
  hideNav,
  hideSignin,
  bottomOuterDivider,
  bottomDivider,
  toggleHandler,
  ...props
}) => {
  const [isActive, setIsactive] = useState(false);

  const nav = useRef(null);
  const hamburger = useRef(null);

  useEffect(() => {
    isActive && openMenu();
    document.addEventListener("keydown", keyPress);
    document.addEventListener("click", clickOutside);
    return () => {
      document.removeEventListener("keydown", keyPress);
      document.addEventListener("click", clickOutside);
      closeMenu();
    };
  });

  const openMenu = () => {
    document.body.classList.add("off-nav-is-active");
    nav.current.style.maxHeight = nav.current.scrollHeight + "px";
    setIsactive(true);
  };

  const closeMenu = () => {
    document.body.classList.remove("off-nav-is-active");
    nav.current && (nav.current.style.maxHeight = null);
    setIsactive(false);
  };

  const keyPress = (e) => {
    isActive && e.keyCode === 27 && closeMenu();
  };

  const clickOutside = (e) => {
    if (!nav.current) return;
    if (
      !isActive ||
      nav.current.contains(e.target) ||
      e.target === hamburger.current
    )
      return;
    closeMenu();
  };

  const classes = classNames(
    "site-header",
    bottomOuterDivider && "has-bottom-divider",
    className
  );

  return (
    <header {...props} className={classes} style={{
      paddingTop: '20px'
    }}>
      <div className="container">
        <div
          className={classNames(
            "site-header-inner",
            bottomDivider && "has-bottom-divider"
          )}
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            width: '100%',
            padding: '0 20px'
          }}
        >
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0px',
            position: 'absolute',
            left: '20px'
          }}>
            <Logo />
            <h3 className="mt-0 mb-0 reveal-from-bottom" data-reveal-delay="200" style={{ marginLeft: '-50px' }}>
              Chandrika
            </h3>
          </div>
          {!hideNav && (
            <>
              <button
                ref={hamburger}
                className="header-nav-toggle"
                onClick={isActive ? closeMenu : openMenu}
              >
                <span className="screen-reader">Menu</span>
                <span className="hamburger">
                  <span className="hamburger-inner"></span>
                </span>
              </button>
              <nav
                ref={nav}
                className={classNames("header-nav", isActive && "is-active")}
                style={{
                  position: 'absolute',
                  right: '20px',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}
              >
                <div className="header-nav-inner">
                  <ul
                    className={classNames(
                      "list-reset text-xs",
                      navPosition && `header-nav-${navPosition}`
                    )}
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      gap: '10px',
                      margin: 0,
                      padding: 0
                    }}
                  >
                    <li style={{ textAlign: 'center', margin: '0 5px' }}>
                      <a
                        href="https://maya-xujs.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-icon-button"
                        style={{
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(5px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          color: 'black',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px',
                          padding: '12px',
                          fontSize: '24px',
                          cursor: 'pointer',
                          display: 'block',
                          width: '60px',
                          height: '60px',
                          textDecoration: 'none'
                        }}
                        title="Location"
                      >
                        📍
                      </a>
                      <span style={{ 
                        display: 'block', 
                        marginTop: '3px', 
                        fontSize: '10px', 
                        color: 'black',
                        fontWeight: '500'
                      }}>
                        Location
                      </span>
                    </li>
                    <li style={{ textAlign: 'center', margin: '0 5px' }}>
                      <a
                        href="https://personal-assistant-topaz-nu.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-icon-button"
                        style={{
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          color: 'black',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px',
                          padding: '12px',
                          fontSize: '24px',
                          cursor: 'pointer',
                          display: 'block',
                          width: '60px',
                          height: '60px',
                          textDecoration: 'none'
                        }}
                        title="Chat"
                      >
                        💬
                      </a>
                      <span style={{ 
                        display: 'block', 
                        marginTop: '3px', 
                        fontSize: '10px', 
                        color: 'black',
                        fontWeight: '500'
                      }}>
                        Chat
                      </span>
                    </li>
                    <li style={{ textAlign: 'center', margin: '0 5px' }}>
                      <a
                        href="https://period-tracker-eosin.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-icon-button"
                        style={{
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          color: 'black',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px',
                          padding: '12px',
                          fontSize: '24px',
                          cursor: 'pointer',
                          display: 'block',
                          width: '60px',
                          height: '60px',
                          textDecoration: 'none'
                        }}
                        title="Track"
                      >
                        📊
                      </a>
                      <span style={{ 
                        display: 'block', 
                        marginTop: '3px', 
                        fontSize: '10px', 
                        color: 'black',
                        fontWeight: '500'
                      }}>
                        Track
                      </span>
                    </li>
                    <li style={{ textAlign: 'center', margin: '0 5px' }}>
                        <a
                        href="https://call-ten-kappa.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-icon-button"
                        style={{
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          color: 'black',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px',
                          padding: '12px',
                          fontSize: '24px',
                          cursor: 'pointer',
                          display: 'block',
                          width: '60px',
                          height: '60px'
                        }}
                        title="Call/Video Connect"
                      >
                        📞
                        </a>
                      
                      <span style={{ 
                        display: 'block', 
                        marginTop: '3px', 
                        fontSize: '10px', 
                        color: 'black',
                        fontWeight: '500'
                      }}>
                        Call
                      </span>
                    </li>
                  </ul>
                  {!hideSignin && (
                    <ul className="list-reset header-nav-right">
                      {/* <li>
                        <a className="button button-dark button-wide-mobile button-sm" onClick={closeMenu}>Sign up</a>
                      </li> */}
                    </ul>
                  )}
                </div>
              </nav>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

Header.propTypes = propTypes;
Header.defaultProps = defaultProps;

export default Header;
