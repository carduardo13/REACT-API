import { useState } from 'react';

export default function Projeto({ projeto, onAtualizarStatus, onExcluir }) {
    const [statusAtual, setStatusAtual] = useState(projeto.status);

    if (!projeto) return null;

    const statusOptions = ['Em andamento', 'Planejamento', 'Concluído', 'Cancelado'];

    const handleStatusChange = async (e) => {
        const novoStatus = e.target.value;
        setStatusAtual(novoStatus);
        await onAtualizarStatus(projeto.id, novoStatus);
    };

    const handleExcluir = () => {
        onExcluir(projeto.id);
    };

    // Função para definir a cor do status
    const getStatusColor = (status) => {
        switch(status) {
            case 'Em andamento': return 'bg-yellow-500';
            case 'Planejamento': return 'bg-blue-500';
            case 'Concluído': return 'bg-green-500';
            case 'Cancelado': return 'bg-red-500';
            default: return 'bg-gray-500';
        }
    };

    return(
        <section className="bg-white shadow-lg rounded-xl p-5 border border-gray-200 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-3">
                <span className="text-sm text-gray-500 font-medium">ID: #{projeto.id}</span>
                <button 
                    onClick={handleExcluir}
                    className="text-red-500 hover:text-red-700 transition-colors p-1 hover:bg-red-50 rounded-full"
                    title="Excluir projeto"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
            
            <h2 className="text-lg font-bold text-gray-800 mb-1">
                {projeto.nomeProjeto}
            </h2>
            
            <p className="text-gray-600 text-sm mb-3">
                <span className="font-medium">Cliente:</span> {projeto.cliente}
            </p>
            
            <div className="flex items-center gap-3 mt-2">
                <span className="text-sm font-medium text-gray-700">Status:</span>
                <select
                    value={statusAtual}
                    onChange={handleStatusChange}
                    className={`${getStatusColor(statusAtual)} text-white text-sm font-medium px-3 py-1 rounded-full cursor-pointer border-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors`}
                >
                    {statusOptions.map((status) => (
                        <option key={status} value={status} className="bg-white text-gray-800">
                            {status}
                        </option>
                    ))}
                </select>
            </div>
        </section>
    );
}