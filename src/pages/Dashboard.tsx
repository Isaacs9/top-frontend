import { Link } from "react-router-dom";

export default function Dashboard() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold">Painel Principal</h1>
            <nav className="mt-4 space-x-4">
                <Link to="/users">👤 Usuários</Link>
                <Link to="/finance">💰 Finanças</Link>
            </nav>
        </div>
    );
}
