describe('Hapus Bahan Baku', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Login lalu hapus stok Gula Aren', () => {
    // ===== LOGIN =====
    cy.fixture('loginData').then((user) => {
      cy.get('input').eq(0).type(user.username)
      cy.get('input').eq(1).type(user.password)
      cy.contains('button', /Masuk/i).click()
    })

    cy.contains(/dashboard/i).should('exist')

    // ===== KE HALAMAN BAHAN BAKU =====
    cy.get('button').first().click() // buka sidebar
    cy.contains('Bahan Baku').click()
    cy.url().should('include', '/bahan-baku')

    // ===== KLIK ICON HAPUS (TEMPAT SAMPAH) =====
    cy.contains('Gula Aren')
      .parents('tr')
      .within(() => {
        cy.get('button').eq(1).click() // tombol hapus (ikon merah)
      })

    // ===== KONFIRMASI JIKA ADA =====
    cy.contains(/hapus/i).click({ force: true })

    // ===== VALIDASI =====
    cy.contains('Gula Aren').should('not.exist')
  })
})
