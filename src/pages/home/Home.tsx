import fotoJuliana from '../../assets/JulianaBorges.jpg';
import ListaPostagens from '../../components/postagem/listapostagens/ListaPostagens';
import ModalPostagem from '../../components/postagem/modalpostagem/ModalPostagem';

function Home() {
    //logica da pagina
    return (
        <>
        <div className="bg-indigo-900 flex justify-center">
            <div className='container grid grid-cols-2 text-white'>
                <div className="flex flex-col gap-4 items-center justify-center py-4">
                    <h2 className="text-5xl font-bold">Blog Juliana Borges</h2>
                    
                    <p className="text-xl">Ideias, pensamentos e opiniões</p>

                    <div className="flex justify-around gap-4">
                        <ModalPostagem/>
                    </div>
                </div>

                <div className="flex justify-center">
                    <img
                    src={fotoJuliana}
                    alt="Foto Juliana Borges"
                    className="w-2/4 rounded-full shadow-black/50 shadow-2xl mt-8"
                    />
                </div>
            </div>
        </div>

         <ListaPostagens />
        </>
    )
}

export default Home