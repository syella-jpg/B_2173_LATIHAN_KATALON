describe('Login Owner - Kappu POS', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Berhasil login sebagai owner', () => {
    cy.fixture('loginPegawai').then((user) => {
      // input username
      cy.get('input')
        .eq(0)
        .should('be.visible')
        .type(user.username)

      // input password
      cy.get('input')
        .eq(1)
        .should('be.visible')
        .type(user.password)

      // klik tombol login
      cy.get('button')
        .contains(/Masuk/i)
        .click()
    })

    // validasi login berhasil
    cy.url().should('not.eq', 'https://kappu-production.up.railway.app/')
    cy.contains(/dashboard|transaksi|penjualan/i).should('exist')
  })
})
