describe('Agenda de Contatos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve incluir um novo contato', () => {
    const nome = `Contato ${Date.now()}`;
    const telefone = '11999990000';
    const email = 'contato.teste@example.com';

    cy.get('input[placeholder="Nome"]').type(nome);
    cy.get('input[placeholder="Telefone"]').type(telefone);
    cy.get('input[placeholder="E-mail"]').type(email);

    cy.contains('button', 'Adicionar').click();

    cy.contains(nome).should('exist');
    cy.contains(telefone).should('exist');
    cy.contains(email).should('exist');
  });

  it('Deve alterar um contato existente', () => {
    const nome = `Editar ${Date.now()}`;
    const telefone = '11888887777';
    const email = 'editar@example.com';

    const novoNome = `${nome} Editado`;
    const novoTelefone = '11777776666';
    const novoEmail = 'editado@example.com';

    // cria contato
    cy.get('input[placeholder="Nome"]').type(nome);
    cy.get('input[placeholder="Telefone"]').type(telefone);
    cy.get('input[placeholder="E-mail"]').type(email);
    cy.contains('button', 'Adicionar').click();
    cy.contains(nome).should('exist');

    // edita o último (recém-criado)
    cy.get('.edit').last().click();
    cy.get('input[placeholder="Nome"]').clear().type(novoNome);
    cy.get('input[placeholder="Telefone"]').clear().type(novoTelefone);
    cy.get('input[placeholder="E-mail"]').clear().type(novoEmail);
    cy.contains('button', 'Salvar').click();

    cy.contains(novoNome).should('exist');
    cy.contains(novoTelefone).should('exist');
    cy.contains(novoEmail).should('exist');
  });

  it('Deve remover um contato', () => {
    const nome = `Remover ${Date.now()}`;
    const telefone = '11666665555';
    const email = 'remover@example.com';

    // cria contato
    cy.get('input[placeholder="Nome"]').type(nome);
    cy.get('input[placeholder="Telefone"]').type(telefone);
    cy.get('input[placeholder="E-mail"]').type(email);
    cy.contains('button', 'Adicionar').click();
    cy.contains(nome).should('exist');

    // aceita confirmação de remoção
    cy.on('window:confirm', () => true);

    // remove o último (recém-criado)
    cy.get('.delete').last().click();

    cy.contains(nome).should('not.exist');
  });
});


