import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import cn from "classnames";
import styles from "./Header.module.css";
import { BsSearch } from "react-icons/bs";
import { ModeContext } from "../../../contexts/ModeContext";
import LOGO_SRC from "../../../assets/images/scglogo2.png";
import LOGO_FULL from "../../../assets/images/scglogo.png";

export default function Header() {
  const { device, setDevice, size, setSize } = React.useContext(ModeContext);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Compact header (fixed, slides down) */}
      <nav
        className={cn(
          styles.navCont,
          styles.compactNav,
          {
            [styles.show]: isScrolled,
          },
          "navbar-expand-lg"
        )}
        aria-hidden={!isScrolled}
        aria-label="Compact navigation"
      >
        <div className={cn(styles.headContainer, styles.compHead)}>
          <div className={styles.brand + " d-flex align-items-center"}>
            <img
              src={LOGO_SRC}
              alt="NS Life Sciences"
              className={styles.logoImg}
            />
          </div>

          {/* collapse menu */}
          <div className={cn(styles.menuCont, "collapse navbar-collapse")}>
            <ul
              className={`${styles.menu} navbar-nav `}
            >
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, styles.navItemComp, isActive && styles.activeNav)
                  }
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, styles.navItemComp, isActive && styles.activeNav)
                  }
                >
                  About
                </NavLink>
              </li>

              <li className="nav-item dropdown">
                <a
                  className={cn(
                    "nav-link dropdown-toggle",
                    styles.navItem, styles.navItemComp,
                    styles.navDropdownToggle
                  )}
                  href="#!"
                  id="productsDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Products
                </a>
                <ul
                  className={cn(
                    "dropdown-menu dropdown-menu-end",
                    styles.dropdownMenu
                  )}
                  aria-labelledby="productsDropdown"
                >
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/food-supplement"
                    >
                      Food Supplement
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/products/cosmetics">
                      Cosmetics
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, styles.navItemComp, isActive && styles.activeNav)
                  }
                >
                  Services
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/blog"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, styles.navItemComp, isActive && styles.activeNav)
                  }
                >
                  Blog
                </NavLink>
              </li>

              <li className="nav-item ms-2">
                <Link className={cn("btn", styles.cta)} to="/contact">
                  Contact
                </Link>
              </li>

              {/* small-screen place for Mode controls (inside collapse) */}
              <li className="nav-item d-lg-none mt-3">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex gap-2 align-items-center">
                    <small className="text-muted me-2">Device</small>
                    <div className={styles.segment}>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          device === "auto" && styles.active
                        )}
                        onClick={() => setDevice("auto")}
                      >
                        Auto
                      </button>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          device === "desktop" && styles.active
                        )}
                        onClick={() => setDevice("desktop")}
                      >
                        Desktop
                      </button>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          device === "mobile" && styles.active
                        )}
                        onClick={() => setDevice("mobile")}
                      >
                        Mobile
                      </button>
                    </div>
                  </div>

                  <div className="d-flex gap-2 align-items-center">
                    <small className="text-muted me-2">Size</small>
                    <div className={styles.segment}>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          size === "large" && styles.activeSecondary
                        )}
                        onClick={() => setSize("large")}
                      >
                        Large
                      </button>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          size === "compact" && styles.activeSecondary
                        )}
                        onClick={() => setSize("compact")}
                      >
                        Compact
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className={cn(styles.wrapper)}>
            <input
              type="text"
              className={cn(styles.input)}
              placeholder="Search..."
            />
            <span className={cn(styles.button)}>
              <BsSearch  className={cn(styles.buttonSearch)} />
            </span>
          </div>

          <div
            className={
              styles.controls + " "
            }
          >
            {/* same controls as before */}
            <div className={styles.groupLabel}>Device</div>
            <div
              className={styles.segment}
              role="tablist"
              aria-label="Device mode"
            >
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.comp,
                  device === "auto" && styles.active
                )}
                onClick={() => setDevice("auto")}
                aria-pressed={device === "auto"}
              >
                Auto
              </button>
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.comp,
                  device === "desktop" && styles.active
                )}
                onClick={() => setDevice("desktop")}
                aria-pressed={device === "desktop"}
              >
                Desktop
              </button>
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.comp,
                  device === "mobile" && styles.active
                )}
                onClick={() => setDevice("mobile")}
                aria-pressed={device === "mobile"}
              >
                Mobile
              </button>
            </div>

            <div className={styles.groupLabel + " ms-3"}>Size</div>
            <div
              className={cn(styles.segment)}
              role="tablist"
              aria-label="Size mode"
            >
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.size,
                  size === "large" && styles.activeSecondary
                )}
                onClick={() => setSize("large")}
                aria-pressed={size === "large"}
              >
                Large
              </button>
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.size,
                  size === "compact" && styles.activeSecondary
                )}
                onClick={() => setSize("compact")}
                aria-pressed={size === "compact"}
              >
                Compact
              </button>
            </div>
          </div>

          <button
            className="navbar-toggler ms-auto"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMain"
            aria-controls="navMain"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>          
        </div>
      </nav>

      {/* Full header (normal page flow) */}
      <nav
        className={cn(styles.navCont, "navbar-expand-lg")}
        aria-label="Main navigation"
      >
        <div className={cn(styles.headContainer, styles.fullHead)}>          
          <div className={styles.brand}>
            <img
              src={LOGO_FULL}
              alt="NS Life Sciences"
              className={styles.logoFullImg}
            />
            {/* titleWrap ถ้าต้องการ */}
          </div>
          <div className={cn(styles.buttomNav)}>  
          {/* collapse menu */}
          <div className="collapse navbar-collapse" id="navMain">
            <ul
              className={`${styles.menu} navbar-nav ms-auto align-items-lg-center`}
            >
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, isActive && styles.activeNav)
                  }
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, isActive && styles.activeNav)
                  }
                >
                  About
                </NavLink>
              </li>

              <li className="nav-item dropdown">
                <a
                  className={cn(
                    "nav-link dropdown-toggle",
                    styles.navItem,
                    styles.navDropdownToggle
                  )}
                  href="#!"
                  id="productsDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Products
                </a>
                <ul
                  className={cn(
                    "dropdown-menu dropdown-menu-end",
                    styles.dropdownMenu
                  )}
                  aria-labelledby="productsDropdown"
                >
                  <li>
                    <Link
                      className="dropdown-item"
                      to="/products/food-supplement"
                    >
                      Food Supplement
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/products/cosmetics">
                      Cosmetics
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, isActive && styles.activeNav)
                  }
                >
                  Services
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/blog"
                  className={({ isActive }) =>
                    cn("nav-link", styles.navItem, isActive && styles.activeNav)
                  }
                >
                  Blog
                </NavLink>
              </li>

              <li className="nav-item ms-2">
                <Link className={cn("btn",styles.navItem, styles.cta)} to="/contact">
                  Contact
                </Link>
              </li>

              {/* small-screen place for Mode controls (inside collapse) */}
              <li className="nav-item d-lg-none mt-3">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex gap-2 align-items-center">
                    <small className="text-muted me-2" style={{color: "white"}}>Device</small>
                    <div className={styles.segment}>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          device === "auto" && styles.active
                        )}
                        onClick={() => setDevice("auto")}
                      >
                        Auto
                      </button>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          device === "desktop" && styles.active
                        )}
                        onClick={() => setDevice("desktop")}
                      >
                        Desktop
                      </button>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          device === "mobile" && styles.active
                        )}
                        onClick={() => setDevice("mobile")}
                      >
                        Mobile
                      </button>
                    </div>
                  </div>

                  <div className="d-flex gap-2 align-items-center">
                    <small className="text-muted me-2">Size</small>
                    <div className={styles.segment}>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          size === "large" && styles.activeSecondary
                        )}
                        onClick={() => setSize("large")}
                      >
                        Large
                      </button>
                      <button
                        className={cn(
                          styles.segmentBtn,
                          size === "compact" && styles.activeSecondary
                        )}
                        onClick={() => setSize("compact")}
                      >
                        Compact
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>        
          
          <div className={cn(styles.wrapper, styles.large)}>
            <input
              type="text"
              className={cn(styles.input, styles.large)}
              placeholder="Search..."
            />
            <span className={cn(styles.button, styles.large)}>
              <BsSearch  className={cn(styles.buttonSearch, styles.large)} />
            </span>
          </div>
          <button
            className="navbar-toggler ms-auto"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMain"
            aria-controls="navMain"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            className={
              styles.controls + " d-none d-lg-flex align-items-center ms-3"
            }
          >
            {/* same controls as before */}
            <div className={styles.groupLabel}>Device</div>
            <div
              className={cn(styles.segment, styles.full)}
              role="tablist"
              aria-label="Device mode"
            >
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.full,
                  device === "auto" && styles.active
                )}
                onClick={() => setDevice("auto")}
                aria-pressed={device === "auto"}
              >
                Auto
              </button>
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.full,
                  device === "desktop" && styles.active
                )}
                onClick={() => setDevice("desktop")}
                aria-pressed={device === "desktop"}
              >
                Desktop
              </button>
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.full,
                  device === "mobile" && styles.active
                )}
                onClick={() => setDevice("mobile")}
                aria-pressed={device === "mobile"}
              >
                Mobile
              </button>
            </div>

            <div className={styles.groupLabel + " ms-3"}>Size</div>
            <div
              className={cn(styles.segment,
              styles.full,
              styles.size)}
              role="tablist"
              aria-label="Size mode"
            >
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.full,
                  size === "large" && styles.activeSecondary
                )}
                onClick={() => setSize("large")}
                aria-pressed={size === "large"}
              >
                Large
              </button>
              <button
                className={cn(
                  styles.segmentBtn,
                  styles.full,
                  size === "compact" && styles.activeSecondary
                )}
                onClick={() => setSize("compact")}
                aria-pressed={size === "compact"}
              >
                Compact
              </button>
            </div>
          </div>                            
          </div>
        </div>
      </nav>
    </>
  );
}
