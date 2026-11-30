import { Link } from "react-router";

const Home = () => {
    return (
        <main className="pagina-inicial">
            <section className="grup-pagines">
                <h2>Usuari</h2>
                <Link to="/Play">Reproductor</Link>
                <Link to="/Profile">Perfil</Link>
            </section>

            <section className="grup-pagines">
                <h2>Admin</h2>
                <Link to="/SongManagment">Gestió de cançons</Link>
            </section>
        </main>
    );
};

export default Home;
