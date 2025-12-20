describe('Edit Bahan Baku', () => {
  beforeEach(() => {
    cy.visit('https://kappu-production.up.railway.app/')
  })

  it('Login lalu edit bahan baku dan simpan', () => {
    // ===== LOGIN =====
    cy.fixture('loginPegawai').then((user) => {
      cy.get('input').eq(0).type(user.username)
      cy.get('input').eq(1).type(user.password)
      cy.contains('button', /Masuk/i).click()
    })

    cy.contains(/dashboard/i).should('exist')

    // ===== KE HALAMAN BAHAN BAKU =====
    cy.get('button').first().click() // buka sidebar
    cy.contains('Bahan Baku').click()
    cy.url().should('include', '/bahan-baku')

    // ===== KLIK ICON EDIT (PENSIL) =====
    cy.contains('Susu Cair')      // contoh bahan yang ada di tabel
      .parents('tr')
      .within(() => {
        cy.get('button').eq(0).click() // tombol edit (pensil biru)
      })

    // ===== EDIT DI MODAL =====
    cy.contains('Edit Bahan Baku')
      .parents('div[role="dialog"], .modal, .fixed')
      .within(() => {
        // edit STOK saja (contoh)
        cy.get('input').eq(3).clear().type('3000')

        // simpan
        cy.contains('button', 'Simpan').click()
      })

    // ===== VALIDASI MINIMAL =====
    cy.contains('Gula Pasir').should('exist')
  })
})
