import { Link, useLocation } from "react-router";

const Menu = () => {
    const location = useLocation();

    if (location.pathname === "/Usuari") {
        return (
            <main className="pagina-inicial">
                <section className="grup-pagines">
                    <h2>Usuari</h2>
                    <Link to="/Play">Reproductor</Link>
                    <Link to="/Profile">Perfil</Link>
                    <Link to="/Playlists">Llistes de reproducció</Link>
                    <Link to="/">Inici</Link>
                </section>
            </main>
        );
    }

    if (location.pathname === "/Admin") {
        return (
            <main className="pagina-inicial">
                <section className="grup-pagines">
                    <h2>Admin</h2>
                    <Link to="/SongManagment">Gestió de cançons</Link>
                    <Link to="/PlaylistManagment">Gestió de llistes de reproducció</Link>
                    <Link to="/ArtistManagment">Gestió d'artistes</Link>
                    <Link to="/UserManagment">Gestió d'usuaris</Link>
                    <Link to="/HistoryManagment">Historial global</Link>
                    <Link to="/">Inici</Link>
                </section>
            </main>
        );
    }

    if (location.pathname === "/Play" || location.pathname === "/Profile" || location.pathname === "/Playlists") {
        return <nav><Link to="/Usuari">Tornar a Usuari</Link></nav>;
    }

    if (
        location.pathname === "/SongManagment"
        || location.pathname === "/PlaylistManagment"
        || location.pathname === "/ArtistManagment"
        || location.pathname === "/UserManagment"
        || location.pathname === "/HistoryManagment"
    ) {
        return <nav><Link to="/Admin">Tornar a Admin</Link></nav>;
    }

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