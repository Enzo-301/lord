import './Sidebar.css'
import { LayoutDashboard, Gamepad2, User } from 'lucide-react'

export function Sidebar({activeTab, setActiveTab}){
    return (
        <aside className="lord-sidebar">
            <h2 className="logo">LORDBAR</h2>

            <nav>
                <div className= {`nav-item ${activeTab === 'dash' ? 'active' : ''}`} onClick={() => setActiveTab('dash')}>

                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </div>
                <div className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => setActiveTab('favorites')}>
                    <Gamepad2 size={20} />
                    <span>Meus Jogos</span>
                </div>
                <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
                    <User size={20} />
                    <span>Perfil</span>
                </div>
            </nav>
        </aside>
    );
}

export default Sidebar;