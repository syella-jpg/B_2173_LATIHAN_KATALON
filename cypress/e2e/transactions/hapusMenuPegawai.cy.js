describe('Hapus Produk dari Daftar Produk', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Login owner lalu hapus produk lewat icon tempat sampah', () => {
    // ===== LOGIN =====
    cy.fixture('loginPegawai').then((user) => {
      cy.get('input').eq(0).type(user.username)
      cy.get('input').eq(1).type(user.password)
      cy.contains('button', /Masuk/i).click()
    })

    cy.contains(/dashboard|produk/i).should('exist')

    // ===== HAPUS PRODUK (ICON TEMPAT SAMPAH) =====
    cy.contains('Kopi Tubruk')
      .parents('.bg-white')        // card produk
      .within(() => {
        cy.get('button')
          .find('svg')             // icon trash
          .last()
          .click()
      })
  })
})
