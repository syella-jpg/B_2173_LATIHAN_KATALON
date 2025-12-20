describe('Transaksi Penjualan - Jus Jeruk', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Login owner lalu melakukan transaksi Jus Jeruk', () => {
    // ===== LOGIN =====
    cy.fixture('loginPegawai').then((user) => {
      cy.get('input').eq(0).type(user.username)
      cy.get('input').eq(1).type(user.password)
      cy.get('button').contains(/Masuk/i).click()
    })  

    cy.contains(/dashboard|transaksi|penjualan/i).should('exist')

    // ===== MASUK HALAMAN TRANSAKSI =====
    cy.contains(/transaksi|penjualan/i).click()

    // ===== TAMBAH MENU JUS JERUK (TANPA LOOP) =====
    cy.contains('Jus Jeruk')
      .parents('.bg-white')
      .find('button')
      .contains('Tambah')
      .click()

    // ===== HAPUS ITEM DI TRANSAKSI =====
cy.contains('Transaksi')
  .parent()                 // area panel transaksi
  .within(() => {
    cy.contains('Hapus').click()
  })

// ===== VALIDASI KERANJANG KOSONG ====
})
})