import axios from "axios";

const api = axios.create({
    baseURL: 'https://blogpessoal-1uvi.onrender.com'
})

//aqui estamos criando uma função anonima e salvando dentro da variavel cadastrarUsuario
//de parametros vamos passar o caminho da url, um objeto chamado dados, e uma função chamada setDados (ele é do tipo função, ou seja Function)
export const cadastrarUsuario = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados);
    setDados(resposta.data); //vamos salvar os dados que veio da resposta e passar pra função que veio lá do componente
}

export const login = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados);
    setDados(resposta.data);
}

export const buscar = async (url: string, setDados: Function, header: Object) => {
    const resposta = await api.get(url, header)
    setDados(resposta.data)
}

export const cadastrar = async (url: string, dados: Object, setDados: Function, header: Object) => {
    const resposta = await api.post(url, dados, header)
    setDados(resposta.data)
}

export const atualizar = async (url: string, dados: Object, setDados: Function, header: Object) => {
    const resposta = await api.put(url, dados, header)
    setDados(resposta.data)
}

export const deletar = async (url: string, header: Object) => {
    await api.delete(url, header)
}