import { useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import "../styles/components/Header.css";

import mainLogo from "../assets/logo/logo-principal-horizontal.svg";

import { mainNavigation } from "../data/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const location = useLocation();

  function closeMenu() {
    setMenuOpen(false);
    setDropdownOpen(false);
  }

  function isDropdownActive(children = []) {
    return children.some(
      (item) => location.pathname === item.path
    );
  }

  return (
    <header className="header">
      <div className="container header__inner">
        {/* LOGO */}

        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <img
            src={mainLogo}
            alt="JCV - Jardins Cultivando Vidas"
            className="brand__logo"
          />
        </Link>

        {/* NAVEGAÇÃO */}

        <nav
          className={`nav ${menuOpen ? "nav--open" : ""}`}
          aria-label="Navegação principal"
        >
          {mainNavigation.map((item) => {
            /* ITEM COM DROPDOWN */

            if (item.children) {
              const active = isDropdownActive(item.children);

              return (
                <div
                  key={item.label}
                  className={`nav-dropdown ${
                    dropdownOpen
                      ? "nav-dropdown--open"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    className={`nav-dropdown__trigger ${
                      active ? "nav__active" : ""
                    }`}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setDropdownOpen(
                        (current) => !current
                      )
                    }
                  >
                    <span>{item.label}</span>

                    <span
                      className="nav-dropdown__arrow"
                      aria-hidden="true"
                    >
                      ▾
                    </span>
                  </button>

                  <div className="nav-dropdown__menu">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          isActive
                            ? "nav-dropdown__link nav-dropdown__link--active"
                            : "nav-dropdown__link"
                        }
                        onClick={closeMenu}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            }

            /* ITEM NORMAL */

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? "nav__active" : undefined
                }
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            );
          })}

          {/* INSTAGRAM */}

          <a
            href="https://www.instagram.com/ongjcv/"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Instagram
          </a>

          {/* DOAÇÃO MOBILE */}

          <Link
            to="/colabore"
            className="mobile-donate"
            onClick={closeMenu}
          >
            Doar agora
          </Link>
        </nav>

        {/* DOAÇÃO DESKTOP */}

        <Link
          to="/colabore"
          className="button button--solid header__donate"
        >
          Doar agora
        </Link>

        {/* MENU MOBILE */}

        <button
          type="button"
          className={`menu-toggle ${
            menuOpen ? "menu-toggle--open" : ""
          }`}
          aria-label={
            menuOpen ? "Fechar menu" : "Abrir menu"
          }
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((current) => !current);

            if (menuOpen) {
              setDropdownOpen(false);
            }
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}