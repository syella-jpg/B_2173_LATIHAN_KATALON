describe('Tambah Bahan Baku', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Login lalu tambah bahan baku Tepung Terigu', () => {
    // ===== LOGIN =====
    cy.fixture('loginData').then((user) => {
      cy.get('input').eq(0).type(user.username)
      cy.get('input').eq(1).type(user.password)
      cy.contains('button', /Masuk/i).click()
    })

    cy.contains(/dashboard/i).should('exist')

    // ===== BUKA SIDEBAR =====
    cy.get('button').first().click() // icon hamburger

    // ===== KE HALAMAN BAHAN BAKU =====
    cy.contains('Bahan Baku').click()
    cy.url().should('include', '/bahan-baku')

    // ===== KLIK + TAMBAH =====
    cy.contains('Tambah').click()

    // ===== ISI FORM (DI MODAL) =====
    cy.contains('Tambah Bahan Baku')
      .parents('div[role="dialog"], .modal, .fixed')
      .within(() => {
        cy.get('input').eq(0).clear().type('Tepung Terigu') // Nama Bahan
        cy.get('input').eq(1).clear().type('Kilogram')     // Satuan
        cy.get('input').eq(2).clear().type('4')            // Stok
        cy.get('input').eq(3).clear().type('1000')         // Harga per satuan

        cy.contains('button', /simpan/i).click()
      })

    // ===== VALIDASI =====
    cy.contains('Tepung Terigu').should('exist')
  })
})
