import { Link } from "react-router";

const Menu = () => {
    return (
        <main className="pagina-inicial">
            <section className="grup-pagines">
                <Link to="/Usuari">Usuari</Link>
            </section>
            <section className="grup-pagines">
                <Link to="/Admin">Admin</Link>
            </section>
        </main>
    );
};

export default Menu;