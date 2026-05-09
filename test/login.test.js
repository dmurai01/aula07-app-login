import { login } from "../src/login.js";
import assert from 'node:assert';

const loginCorreto = 'Daniela';
const senhaCorreta = 'daniela123'
const retornoEsperadoCorreto = 'Logado com sucesso!'
const loginIncorreto = 'teste'
const senhaIncorreta = 'teste122'
const retornoEsperadoIncorreto = 'Usuário não encontrado'

describe('Testes de login', () => {
    it('Verificar se ao passar login e senha corretos, dá mensagem de sucesso', () => {
        const resultado = login(loginCorreto, senhaCorreta)
        
        assert.equal(resultado, retornoEsperadoCorreto)
    });
    
    it('Verificar se ao passar login ou senha incorretos, dá mensagem de não encontrado', () => {
        const resultado = login(loginIncorreto, senhaIncorreta)

        assert.equal(resultado, retornoEsperadoIncorreto)
    });

    
});