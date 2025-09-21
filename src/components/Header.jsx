import Logo from '../assets/2.png'
import './Header.css'
function Header() {
    return(
        <header>
            <a href="/" className='logo'>
            <img width={150} src={Logo} alt="" />
            <h1>Invest In Yourself</h1>
            </a>
            <div className="links">
                <a href="#">Afzalliklar</a>
                <a href="#">Ustozimiz</a>
                <a href="#">Aloqa</a>
            </div>
            <button>+99897 922 3331</button>
        </header>
    )
}

export default Header