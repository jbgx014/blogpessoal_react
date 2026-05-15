import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type Usuario from "../../models/Usuario";
import { useNavigate } from "react-router-dom";
import { cadastrarUsuario } from "../../services/Service";
import { ClipLoader } from "react-spinners";
import { ToastAlerta } from "../../utils/ToastAlerta";

function Cadastro() {

    //esse é um hook de poderes de navegação, você consegue ir pra qualquer rota usando ele
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false); //aplicação foi iniciada, ele começa a rodar
    const [confirmarSenha, setConfirmarSenha] = useState<string>(""); //esse é pra confirmar se a senha digitada é igual
    const [usuario, setUsuario] = useState<Usuario>({
        id: 0,
        nome: "",
        usuario: "",
        senha: "",
        foto: "",
    })

    useEffect(() => {
        if (usuario.id !== 0) {
            retornar()
        }
    }, [usuario])

    function retornar() {
        navigate('/login') //essa função vai disparar para essa rota de /login
    }

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) { //o "e" está representando o elemento, target lá dentro dessa função eu estou apontando pro atributo do elemento
        setUsuario({
            ...usuario, //aqui ele tá trazendo todas as variaveis da classe Usuario
            [e.target.name]: e.target.value //pelo name que está no elemento eu vou passar para o objeto
        })
    }

    function handleConfirmarSenha(e: ChangeEvent<HTMLInputElement>) {
        setConfirmarSenha(e.target.value)
    }

    async function cadastrarNovoUsuario(e: FormEvent<HTMLFormElement>) {
        e.preventDefault() //pra que o usuário não precise digitar todo formulário de novo, se ele tiver esquecido algo

        if (confirmarSenha === usuario.senha && usuario.senha.length >= 8) {

            setIsLoading(true)

            try {
                await cadastrarUsuario(`/usuarios/cadastrar`, usuario, setUsuario)
                ToastAlerta("Usuário cadastrado com sucesso!", "sucesso")
            } catch (error) {
                ToastAlerta("Erro ao cadastrar o usuário!", "erro")
            }
        } else {
            ToastAlerta("Dados do usuário inconsistentes! Verifique as informações do cadastro.", "erro")
            setUsuario({ ...usuario, senha: '' }) //Limpando a Senha no Estado (setUsuario)    ...usuario: Ele cria uma cópia de todos os dados atuais do usuário (nome, e-mail, foto, etc.)    senha: '': Ele "sobrescreve" apenas o campo da senha, deixando-o vazio.   Resultado: O formulário mantém o nome e o e-mail preenchidos (para o usuário não ter que digitar tudo de novo), mas limpa o campo de senha para ele tentar novamente.
            setConfirmarSenha('')
        }

        setIsLoading(false)
    }

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-screen 
            place-items-center font-bold">
                <div
                    className="bg-[url('https://i.imgur.com/ZZFAmzo.jpg')] lg:block hidden bg-no-repeat 
                    w-full min-h-screen bg-cover bg-center"
                ></div>
                <form className='flex justify-center items-center flex-col w-2/3 gap-3'
                    onSubmit={cadastrarNovoUsuario}>



                    <h2 className='text-slate-900 text-5xl'>Cadastrar</h2>
                    <div className="flex flex-col w-full">
                        <label htmlFor="nome">Nome</label>
                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Nome"
                            className="border-2 border-slate-700 rounded p-2"
                            value={usuario.nome}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                        />
                    </div>
                    <div className="flex flex-col w-full">
                        <label htmlFor="usuario">Usuario</label>
                        <input
                            type="text"
                            id="usuario"
                            name="usuario"
                            placeholder="Usuario"
                            className="border-2 border-slate-700 rounded p-2"
                            value={usuario.usuario}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                        />
                    </div>
                    <div className="flex flex-col w-full">
                        <label htmlFor="foto">Foto</label>
                        <input
                            type="text"
                            id="foto"
                            name="foto"
                            placeholder="Foto"
                            className="border-2 border-slate-700 rounded p-2"
                            value={usuario.foto}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                        />
                    </div>
                    <div className="flex flex-col w-full">
                        <label htmlFor="senha">Senha</label>
                        <input
                            type="password"
                            id="senha"
                            name="senha"
                            placeholder="Senha"
                            className="border-2 border-slate-700 rounded p-2"
                            value={usuario.senha}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                        />
                    </div>
                    <div className="flex flex-col w-full">
                        <label htmlFor="confirmarSenha">Confirmar Senha</label>
                        <input
                            type="password"
                            id="confirmarSenha"
                            name="confirmarSenha"
                            placeholder="Confirmar Senha"
                            className="border-2 border-slate-700 rounded p-2"
                            value={confirmarSenha}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => handleConfirmarSenha(e)}
                        />
                    </div>
                    <div className="flex justify-around w-full gap-8">
                        <button
                            type='reset'
                            className='rounded text-white bg-red-400 hover:bg-red-700 w-1/2 py-2'
                            onClick={retornar}
                        >
                            Cancelar
                        </button>
                        <button
                            type='submit'
                            className='rounded text-white bg-indigo-400 
                            hover:bg-indigo-900 w-1/2 py-2
                            flex justify-center'
                        >
                            {isLoading ?
                                <ClipLoader
                                    color="#ffffff"
                                    size={24}
                                /> :
                                <span>Cadastrar</span>
                            }
                        </button>
                    </div>
                </form>
            </div>
        </>
    )

}

export default Cadastro