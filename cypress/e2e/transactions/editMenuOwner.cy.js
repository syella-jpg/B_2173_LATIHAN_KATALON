describe('Edit Produk Menu', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Login owner lalu edit menu dan simpan', () => {
    // ===== LOGIN =====
    cy.fixture('loginData').then((user) => {
      cy.get('input').eq(0).type(user.username)
      cy.get('input').eq(1).type(user.password)
      cy.contains('button', /Masuk/i).click()
    })

    cy.contains(/dashboard|produk/i).should('exist')

    // ===== KLIK ICON EDIT (PENSIL) =====
    cy.contains('Jus Jeruk')
      .parents('.bg-white')        // card produk
      .within(() => {
        cy.get('button')
          .eq(1)                  // biasanya urutan: Tambah | Edit | Hapus
          .click()
      })

    // ===== EDIT DATA (TERSERAH, CONTOH: HARGA) =====
    cy.get('input')
      .eq(1)                      // input harga
      .clear()
      .type('21000')

    // ===== SIMPAN =====
    cy.contains('button', /simpan/i).click()

    // ===== VALIDASI =====
    cy.contains('Jus Jeruk').should('exist')
  })
})
    