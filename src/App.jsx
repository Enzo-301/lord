import { useState,useEffect} from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { gameData } from './data/games';
import { GameCard } from './components/GameCard';
import AOS from 'aos';
import "aos/dist/aos.css";
import './App.css';

function App() {
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState("dash");

    // Filtramos os jogos apenas para a busca (sem o filtro de aba aqui)
    const filteredGames = gameData.filter((game) => 
        game.title.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
            easing: "easy-in-out",
        })
    },[]);

    return (
        <div className='lord-app'>
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="lord-main">
                <Header search={search} setSearch={setSearch} />

                <div className="lord-content">
                    
                    {/* TELA 1: DASHBOARD (Só aparece se activeTab for "dash") */}
                    {activeTab === "dash" && (
                        <>
                            <h2 className="section-title">
                                {search ? `Resultados para: ${search}` : "Jogos Recentes"}
                            </h2>
                            <div className="lord-grid">
                                {filteredGames.length > 0 ? (
                                    filteredGames.map((g, index) => (
                                        <GameCard key={g.id} {...g} 
                                            index={index}
                                        />
                                    ))
                                ) : (
                                    <p style={{ color: 'white' }}>Nenhum jogo encontrado...</p>
                                )}
                            </div>
                        </>
                    )}

                    {/* TELA 2: MEUS JOGOS (Exemplo de outra página) */}
                    {activeTab === "games" && (
                        <div className="tab-page">
                            <h2 className="section-title">Meus Jogos</h2>
                            <p style={{ color: 'white' }}>Sua biblioteca está vazia por enquanto.</p>
                        </div>
                    )}

                    {/* TELA 3: PERFIL OU CONFIGURAÇÕES */}
                    {activeTab === "profile" && (
                        <div className="tab-page">
                            <h2 className="section-title">Meu Perfil</h2>
                            <p style={{ color: 'white' }}>Configurações da conta do Enzo.</p>
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
}

export default App;