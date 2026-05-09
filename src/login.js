/*
    Preciso de uma função capaz de receber duas entradas: Login e Senha. Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.”, caso exista um usuário com login e senha iguais aos informados. Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.
*/

const usuarios = [
    {
        login: 'Daniela',
        senha: 'daniela123'
    },
    {
        login: 'Jaime',
        senha: 'jaime123'
    },
    {
        login: 'Clarisse',
        senha: 'clarisse123'
    }
];


export function login(loginRecebido, senhaRecebida) {
    for (const usuario of usuarios) {
        if (usuario.login == loginRecebido && usuario.senha == senhaRecebida) {
            return 'Logado com sucesso!';
        }
    }
    return 'Usuário não encontrado'


    // let resultado = 'Usuário não encontrado'

    // usuarios.forEach(function(usuario) {
    //     if (usuario.login == loginRecebido && usuario.senha == senhaRecebida) {
    //         resultado =  'Logado com sucesso!'
    //     }
    // });
    // return resultado



    // for (let i = 0; i < usuarios.length; i++) {
    //     if (usuarios[i].login == loginRecebido && usuarios[i].senha == senhaRecebida) {
    //         return 'Logado com sucesso!'
    //     }
    //     return 'Usuário não encontrado'
    // }

};

