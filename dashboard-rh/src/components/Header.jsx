import logoImage from '../assets/logoTech.png'
function Header(){
    return (
        <nav className="navbar">
        <img src={logoImage} alt="Logo TechNova" className="logo-img" />
        <span className="logo-text">TechNova Solutions</span>
      </nav>
    )
}
export default Header;
