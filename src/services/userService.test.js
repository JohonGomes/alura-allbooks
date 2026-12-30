const { emailExiste, usuarioExiste } = require('./userService')

const database = {
    usuarios: [
        { email: 'ana@example.com', senha: '1234' },
        { email: 'bia@example.com', senha: '5678' }
    ]
}

describe('emailExiste', () => {
    test('encontra um e-mail cadastrado', () => {
        expect(emailExiste('bia@example.com', database)).toBe(true)
    })

    test('retorna falso para um e-mail desconhecido', () => {
        expect(emailExiste('leo@example.com', database)).toBe(false)
    })
})

describe('usuarioExiste', () => {
    test('aceita o e-mail e a senha do mesmo usuário', () => {
        expect(usuarioExiste('ana@example.com', '1234', database)).toBe(true)
    })

    test('rejeita a senha de outro usuário', () => {
        expect(usuarioExiste('ana@example.com', '5678', database)).toBe(false)
    })

    test('rejeita um e-mail desconhecido mesmo com uma senha cadastrada', () => {
        expect(usuarioExiste('leo@example.com', '1234', database)).toBe(false)
    })
})
