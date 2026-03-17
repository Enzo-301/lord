import './Sidebar.css'
import { LayoutDashboard, Gamepad2, User } from 'lucide-react'

export function Sidebar() {
    return (
        <aside className="lord-sidebar">
            <h2 className="logo">LORDBAR</h2>

            <nav>
                <div className="nav-item active">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </div>
                <div className="nav-item">
                    <Gamepad2 size={20} />
                    <span>Meus Jogos</span>
                </div>
                <div className="nav-item">
                    <User size={20} />
                    <span>Perfil</span>
                </div>
            </nav>
        </aside>
    );
}

export default Sidebar;