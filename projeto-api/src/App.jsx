import { useEffect, useState } from 'react'
import Header from './componentes/Header';
import Projeto from './componentes/Projeto';
import api from './services/api';
import './App.css'

function App() {
  const [listaProjetos, setListaProjetos] = useState([])
  const [idBusca, setBusca] = useState('');
  const [loading, setLoading] = useState(false);

  const buscaProjetos = async () => {
    setLoading(true);
    try {
      const resposta = await api.get('/projetos');
      setListaProjetos(resposta.data)
    } catch (error) {
      console.error("Erro ao buscar Projetos");
      alert("Erro ao carregar projetos");
    } finally {
      setLoading(false);
    }
  }

  const buscaProjetoId = async () => {
    if (!idBusca.trim()) {
      buscaProjetos();
      return
    }
    setLoading(true);
    try {
      const resposta = await api.get(`/projetos/${idBusca}`)
      if (resposta.data) {
        setListaProjetos([resposta.data])
      } else {
        setListaProjetos([])
      }
    } catch (error) {
      console.error("Projeto nao encontrado", error);
      setListaProjetos([])
      alert("Projeto não encontrado");
    } finally {
      setLoading(false);
    }
  }

  const atualizarStatusProjeto = async (id, novoStatus) => {
    try {
      // CORREÇÃO: Mudar de PUT para PATCH
      await api.patch(`/projetos/${id}`, { status: novoStatus });
      
      // Atualiza a lista local
      setListaProjetos(prevLista => 
        prevLista.map(projeto => 
          projeto.id === id ? { ...projeto, status: novoStatus } : projeto
        )
      );
      
      alert(`Status atualizado para: ${novoStatus}`);
    } catch (error) {
      console.error("Erro ao atualizar status", error);
      alert("Erro ao atualizar status do projeto");
    }
  }

  const excluirProjeto = async (id) => {
    if (!window.confirm(`Tem certeza que deseja excluir o projeto ID ${id}?`)) {
      return;
    }

    try {
      await api.delete(`/projetos/${id}`);
      
      // Remove o projeto da lista local
      setListaProjetos(prevLista => 
        prevLista.filter(projeto => projeto.id !== id)
      );
      
      alert(`Projeto ID ${id} excluído com sucesso!`);
    } catch (error) {
      console.error("Erro ao excluir projeto", error);
      alert("Erro ao excluir o projeto");
    }
  }

  useEffect(() => {
    buscaProjetos()
  }, []);

  return (
    <div>
      <Header />
      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center p-6 bg-white shadow-sm border-b border-gray-200">
        <input
          type="text"
          placeholder='Digite o ID do Projeto'
          value={idBusca}
          onChange={(e) => setBusca(e.target.value)}
          className="px-4 py-2 w-full sm:w-64 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
        />

        <button onClick={buscaProjetoId} className="w-full sm:w-auto px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-colors cursor-pointer">
          Buscar por ID
        </button>

        <button
          onClick={() => { setBusca(''); buscaProjetos(); }}
          className="w-full sm:w-auto px-5 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-md shadow-sm transition-colors cursor-pointer"
        >
          Limpar
        </button>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 p-5'>
        {loading ? (
          <p className="text-center w-full col-span-full">Carregando projetos...</p>
        ) : Array.isArray(listaProjetos) && listaProjetos.length > 0 ? (
          listaProjetos.map((projeto) => (
            projeto && <Projeto 
              key={projeto.id} 
              projeto={projeto} 
              onAtualizarStatus={atualizarStatusProjeto}
              onExcluir={excluirProjeto}
            />
          ))
        ) : (
          <p className='text-center w-full col-span-full text-gray-500'>Nenhum Projeto encontrado</p>
        )}
      </div>
    </div>
  )
}

export default App