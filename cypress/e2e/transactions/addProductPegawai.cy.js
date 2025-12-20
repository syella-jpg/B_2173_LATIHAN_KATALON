describe('Login Owner & Tambah Produk - Kappu POS', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Login owner lalu tambah produk Matcha', () => {
    // ===== LOGIN OWNER (sesuai punyamu) =====
    cy.fixture('loginPegawai').then((user) => {
      cy.get('input').eq(0).should('be.visible').type(user.username)
      cy.get('input').eq(1).should('be.visible').type(user.password)
      cy.get('button').contains(/Masuk/i).click()
    })

    cy.contains(/dashboard|transaksi|penjualan/i).should('exist')

    // ===== MASUK MENU PRODUK =====
    cy.contains(/menu|produk/i).click()

    // ===== KLIK TAMBAH PRODUK =====
    cy.contains(/tambah produk/i).click()

    // ===== ISI FORM PRODUK =====
    cy.get('input').eq(0).clear().type('Matcha')   // nama produk
    cy.get('input').eq(1).clear().type('29000')    // harga
    cy.get('input').eq(2).clear().type('30')       // stok

    // ===== SIMPAN =====
    cy.get('button').contains(/simpan/i).click()

    // ===== VALIDASI =====
    cy.contains('Matcha').should('exist')
    cy.contains('30').should('exist')
  })
    
})
