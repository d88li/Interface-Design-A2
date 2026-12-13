import { imageUrl } from "@/assets/images";
import "./Navigation.css";

export interface NavigationProps {
  /** Where the logo goes (plan revision 5). Without it the logo is a plain picture. */
  logoHref?: string;
  /** Stick to the top of the page and stay above its content while scrolling (plan revision 6). */
  sticky?: boolean;
  /** Called when the search pill (Anywhere · Any week · Add guests) is pressed. */
  onSearchClick?: () => void;
  /** Called when "Become a Host" is pressed. */
  onHostClick?: () => void;
  /** Called when the globe (language) button is pressed. */
  onLanguageClick?: () => void;
  /** Called when the menu/profile pill is pressed. */
  onMenuClick?: () => void;
}

/** Search circle — Figma imgGroup2 (I27:9260;27:9207). */
function SearchIcon() {
  return (
    <svg className="ds-navigation__search-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle className="ds-navigation__search-bg" cx="16" cy="16" r="16" fill="currentColor" />
      <circle className="ds-navigation__search-glass" cx="15" cy="15" r="4" strokeWidth="2" />
      <line className="ds-navigation__search-glass" x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" strokeWidth="2" />
    </svg>
  );
}

/** Globe — Figma imgEllipse11 + imgEllipse12 + imgLine8 (I8:194;6:807). */
function GlobeIcon() {
  return (
    <svg className="ds-navigation__globe-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible" aria-hidden="true">
      <circle cx="8" cy="8" r="8" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="8" cy="8" rx="3" ry="8" stroke="currentColor" strokeWidth="1.5" />
      <line x1="0" y1="8.25" x2="16" y2="8.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Hamburger — Figma imgFrame17 (I8:194;6:761). */
function MenuIcon() {
  return (
    <svg className="ds-navigation__menu-icon" width="14" height="9.5" viewBox="0 0 14 9.5" fill="none" aria-hidden="true">
      <line x1="0" y1="0.75" x2="14" y2="0.75" stroke="currentColor" strokeWidth="1.5" />
      <line x1="0" y1="4.75" x2="14" y2="4.75" stroke="currentColor" strokeWidth="1.5" />
      <line x1="0" y1="8.75" x2="14" y2="8.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Avatar with notification dot — Figma imgGroup3, imgGroup5 (mask), imgGroup6, imgEllipse8 (I8:194;6:789). */
function AvatarIcon() {
  return (
    <svg className="ds-navigation__avatar" width="32" height="34" viewBox="0 0 32 34" fill="none" overflow="visible" aria-hidden="true">
      <defs>
        <clipPath id="ds-navigation-avatar-mask">
          <circle cx="17" cy="17" r="12.1875" />
        </clipPath>
      </defs>
      <circle className="ds-navigation__avatar-bg" cx="17" cy="17" r="15" fill="currentColor" />
      <g className="ds-navigation__avatar-person" clipPath="url(#ds-navigation-avatar-mask)" fill="currentColor">
        <circle cx="17" cy="15.125" r="6.5625" />
        <circle cx="17" cy="31.0625" r="11.25" />
      </g>
      <circle className="ds-navigation__avatar-dot" cx="28" cy="4" r="5.5" strokeWidth="1" fill="currentColor" />
    </svg>
  );
}

export function Navigation({ logoHref, sticky = false, onSearchClick, onHostClick, onLanguageClick, onMenuClick }: NavigationProps) {
  const logo = imageUrl("navigation-logo");
  return (
    <header className={sticky ? "ds-navigation ds-navigation--sticky" : "ds-navigation"} data-testid="ds-navigation">
      <div className="ds-navigation__logo">
        {logo &&
          (logoHref ? (
            <a className="ds-navigation__logo-link" href={logoHref}>
              <img src={logo} alt="Airbnb" />
            </a>
          ) : (
            <img src={logo} alt="Airbnb" />
          ))}
      </div>

      <button type="button" className="ds-navigation__search" onClick={onSearchClick}>
        <span className="ds-navigation__search-fields">
          <span className="ds-navigation__field">Anywhere</span>
          <span className="ds-navigation__divider" aria-hidden="true" />
          <span className="ds-navigation__field">Any week</span>
          <span className="ds-navigation__divider" aria-hidden="true" />
          <span className="ds-navigation__field ds-navigation__field--placeholder">Add guests</span>
        </span>
        <SearchIcon />
      </button>

      <div className="ds-navigation__actions">
        <button type="button" className="ds-navigation__host" onClick={onHostClick}>
          Become a Host
        </button>
        <button type="button" className="ds-navigation__language" aria-label="Choose a language" onClick={onLanguageClick}>
          <GlobeIcon />
        </button>
        <button type="button" className="ds-navigation__menu" aria-label="Open menu" onClick={onMenuClick}>
          <MenuIcon />
          <AvatarIcon />
        </button>
      </div>
    </header>
  );
}
