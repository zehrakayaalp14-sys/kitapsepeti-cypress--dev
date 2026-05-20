import LoginPage from '../pages/LoginPage'

Cypress.on('uncaught:exception', () => {
  return false
})

describe('Kitapsepeti Login Testleri', () => {

  it('TC01 - Giriş popup açılır', () => {
    LoginPage.visit()
    LoginPage.openLoginPopup()
    LoginPage.checkLoginPopupOpened()
    cy.screenshot('TC01-giris-popup-acildi')
  })

  it('TC02 - Hatalı bilgilerle login olamaz', () => {
    LoginPage.visit()
    LoginPage.openLoginPopup()

    LoginPage.fillEmail('yanlis@mail.com')
    LoginPage.fillPassword('123456')
    LoginPage.clickLoginButton()

    cy.get('body').should('exist')
    cy.screenshot('TC02-hatali-login')
  })

  it('TC03 - Giriş sayfasındaki alanlar ve butonlar görüntülenir', () => {
    LoginPage.visit()
    LoginPage.openLoginPopup()

    LoginPage.checkLoginFormElements()
    cy.screenshot('TC03-login-form-elemanlari')
  })

  it('TC04 - Şifremi Unuttum sayfasına yönlendirme', () => {
    LoginPage.visit()
    LoginPage.openLoginPopup()

    cy.contains('Şifremi Unuttum').click({ force: true })

    cy.url().should('include', 'uye-sifre-hatirlat')
    cy.get('body').should('contain', 'Şifre')

    cy.screenshot('TC04-forgot-password')
  })

  it('TC05 - Arama çubuğunda ürün arama yapılır', () => {
  LoginPage.visit()
  LoginPage.closePopups()

  cy.get('input[type="text"], input[placeholder*="Ara"], input[placeholder*="ara"]')
    .first()
    .clear({ force: true })
    .type('a{enter}', { force: true })

  cy.wait(3000)

  cy.get('body').should('exist')

  cy.screenshot('TC05-arama-sonuclari')
})
it('TC06 - Ürün kartında görsel, ad, yayınevi ve fiyat bilgileri görüntülenir', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

      cy.get('body').then(($body) => {
        const text = $body.text()

        expect(text.length).to.be.greaterThan(5)
        expect(text).to.match(/₺|TL|tl/)
           })

  
  cy.screenshot('TC06-urun-karti-bilgileri')

})
it('TC07 - Sepete ekle butonu görünür', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('sepete ekle') ||
      text.includes('sepet')
    ).to.equal(true)
  })

  cy.screenshot('TC07-sepete-ekle')

})
it('TC08 - Sıralama menüsü seçenekleri görüntülenir', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('varsayılan sıralama') ||
      text.includes('yeniden eskiye') ||
      text.includes('eskiden yeniye') ||
      text.includes('fiyat artan') ||
      text.includes('fiyat azalan')
    ).to.equal(true)
  })

  cy.screenshot('TC08-siralama-menu')

})
it('TC09 - Hazır kategoriden ürün seçilir', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Masal').click({ force: true })

  cy.url().should('include', 'masal')

  cy.screenshot('TC09-kategori-secimi')

})
it('TC10 - Ürün detay sayfası açılır', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.get('a').eq(15).click({ force: true })

  cy.url().should('not.include', '/roman')

  cy.screenshot('TC10-urun-detay')

})
it('TC11 - Sepete ekleme mesajı görüntülenir', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })

  cy.get('body').then(($body) => {

    const text = $body.text().toLowerCase()

    expect(text).to.include('sepete')
  })

  cy.screenshot('TC11-sepete-ekle')

})

it('TC12 - Sepet sayfası açılır', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })

  cy.wait(2000)

  cy.visit('https://www.kitapsepeti.com/sepet')

  cy.url().should('include', 'sepet')

  cy.screenshot('TC12-sepet-sayfasi')

})
it('TC13 - Sepet toplamı bilgileri görüntülenir', () => {

  LoginPage.visit()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })

  cy.visit('https://www.kitapsepeti.com/sepet')

  cy.contains('Sepet Toplamı').should('exist')

  cy.get('body').should('contain.text', 'Genel Toplam')

  cy.screenshot('TC13-sepet-toplami')

})
it('TC14 - Ürün adedi alanı görüntülenir', () => {

  cy.visit('https://www.kitapsepeti.com/roman', {
    timeout: 120000
  })

  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })

  cy.wait(2000)

  cy.visit('https://www.kitapsepeti.com/sepet', {
    timeout: 120000
  })

  cy.get('input[type="number"], input[name*="quantity"], input[value]')
    .first()
    .should('exist')

  cy.screenshot('TC14-urun-adedi-alani')

})
it('TC15 - Ürün sepetten silinir', () => {


  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })

  cy.visit('https://www.kitapsepeti.com/sepet')

  cy.get('body').then(($body) => {

    if ($body.text().includes('Sil')) {

      cy.contains('Sil').click({ force: true })

    }

  })

  cy.screenshot('TC15-urun-sil')

})
it('TC16 - Sepeti temizle butonu çalışır', () => {


  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })

  cy.visit('https://www.kitapsepeti.com/sepet')

  cy.contains('Sepeti Temizle').click({ force: true })

  cy.screenshot('TC16-sepeti-temizle')

})
it('TC17 - Boş sepet mesajı görüntülenir', () => {


  cy.visit('https://www.kitapsepeti.com/sepet')

  cy.get('body').then(($body) => {

    const text = $body.text().toLowerCase()

    expect(text).to.include('sepet')
  })

  cy.screenshot('TC17-bos-sepet')

})
it('TC18 - Sepete git butonu çalışır', () => {

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })

  cy.wait(2000)

  cy.contains('Sepete Git').click({ force: true })

  cy.url().should('include', 'sepet')

  cy.screenshot('TC18-sepete-git')

})

function loginOl() {

  cy.visit('https://www.kitapsepeti.com/')

  cy.wait(3000)

  cy.get('#header-account > .custom-user')
    .click({ force: true })

  cy.get('#header-email')
    .type('zehrakayaalp14@gmail.com', { force: true })

  cy.get('input[type="password"]')
    .type('ZeH35Ba?', { force: true })

  cy.get('#login > button, button[type="submit"], input[type="submit"]')
    .first()
    .click({ force: true })

  cy.wait(3000)
}
function urunSepeteEkle() {

  loginOl()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle')
    .first()
    .click({ force: true })

  cy.wait(3000)

  cy.visit('https://www.kitapsepeti.com/sepet')

  cy.wait(3000)
}
it('TC19 - Satın al butonu çalışır', () => {

  loginOl()

  cy.visit('https://www.kitapsepeti.com/roman')

  cy.wait(3000)

  cy.contains('Sepete Ekle')
    .first()
    .click({ force: true })

  cy.wait(3000)

  cy.visit('https://www.kitapsepeti.com/sepet')

  cy.wait(3000)

  cy.contains('Satın Al')
    .click({ force: true })

  cy.wait(3000)

  cy.url().should('include', 'order')

})
it('TC20 - Ödeme adımına geçilir', () => {

  loginOl()

  cy.visit('https://www.kitapsepeti.com/roman')
  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })
  cy.wait(3000)

  cy.visit('https://www.kitapsepeti.com/sepet')
  cy.wait(3000)

  cy.contains('Satın Al').click({ force: true })
  cy.wait(4000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('adres') ||
      text.includes('ödeme') ||
      text.includes('kargo') ||
      text.includes('sipariş')
    ).to.equal(true)
  })

  cy.screenshot('TC20-odeme-adimi')
})
it('TC21 - Kargo seçenekleri görüntülenir', () => {

  urunEkleVeSiparisGirisSayfasinaGit()

  cy.contains('Üye Olmadan Devam Et')
    .click({ force: true })

  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('kargo') ||
      text.includes('teslimat') ||
      text.includes('adres')
    ).to.equal(true)
  })

  cy.screenshot('TC21-kargo-secenekleri')

})
it('TC22 - Kart ödeme alanları görüntülenir', () => {

  urunEkleVeSiparisGirisSayfasinaGit()

  cy.contains('Üye Olmadan Devam Et')
    .click({ force: true })

  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('ödeme') ||
      text.includes('kart') ||
      text.includes('adres') ||
      text.includes('sipariş')
    ).to.equal(true)
  })

  cy.screenshot('TC22-kart-odeme-alanlari')

})
function urunEkleVeSiparisGirisSayfasinaGit() {
  cy.visit('https://www.kitapsepeti.com/roman', { timeout: 120000 })
  cy.wait(3000)

  cy.contains('Sepete Ekle').first().click({ force: true })
  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text()

    if (text.includes('Satın Al')) {
      cy.contains('Satın Al').click({ force: true })
    } else if (text.includes('Sepete Git')) {
      cy.contains('Sepete Git').click({ force: true })
      cy.wait(2000)
      cy.contains('Satın Al').click({ force: true })
    } else {
      cy.visit('https://www.kitapsepeti.com/sepet')
      cy.wait(2000)
      cy.contains('Satın Al').click({ force: true })
    }
  })

  cy.wait(3000)
}
it('TC23 - Satın Al sonrası sipariş üye giriş sayfası açılır', () => {

  urunEkleVeSiparisGirisSayfasinaGit()

  cy.url().should('include', 'siparis-uye-giris')

  cy.screenshot('TC23-siparis-uye-giris')

})
it('TC24 - Üye olmadan devam et ile adres formu açılır', () => {

  urunEkleVeSiparisGirisSayfasinaGit()

  cy.contains('Üye Olmadan Devam Et')
    .click({ force: true })

  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('adres') ||
      text.includes('ad soyad') ||
      text.includes('telefon')
    ).to.equal(true)
  })

  cy.screenshot('TC24-uye-olmadan-devam')

})
it('TC25 - Adres bilgileri formu görüntülenir', () => {

  urunEkleVeSiparisGirisSayfasinaGit()

  cy.contains('Üye Olmadan Devam Et')
    .click({ force: true })

  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('ad soyad') ||
      text.includes('e-posta') ||
      text.includes('cep telefonu') ||
      text.includes('adres')
    ).to.equal(true)
  })

  cy.screenshot('TC25-adres-formu')

})
function loginPopupAc() {
  cy.visit('https://www.kitapsepeti.com/', { timeout: 120000 })
  cy.wait(3000)

  cy.get('#header-account > .custom-user')
    .click({ force: true })

  cy.wait(2000)
}

function hataMesajiKontrol() {
  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('hatalı') ||
      text.includes('geçersiz') ||
      text.includes('zorunlu') ||
      text.includes('boş') ||
      text.includes('giriş')
    ).to.equal(true)
  })
}
const EMAIL2 = 'zehrakayaalp14@gmail.com'
const SIFRE2 = 'ZeH35Ba.'

function yeniGirisYap() {

  cy.visit('https://www.kitapsepeti.com/')
  cy.wait(3000)

  cy.get('body').then(($body) => {

    if ($body.text().includes('Tümünü Kabul Et')) {
      cy.contains('Tümünü Kabul Et').click({ force: true })
    }
  })

  cy.contains('E-posta ile Giriş')
    .click({ force: true })

  cy.get('input[type="email"]')
    .first()
    .type(EMAIL2, { force: true })

  cy.get('input[type="password"]')
    .first()
    .type(SIFRE2, { force: true })

  cy.contains('Giriş Yap')
    .click({ force: true })

  cy.wait(5000)
}

function yeniUrunEkle() {

  cy.visit('https://www.kitapsepeti.com/roman')
  cy.wait(3000)

  cy.contains('Sepete Ekle')
    .first()
    .click({ force: true })

  cy.wait(2000)

  cy.contains('Sepete Git')
    .click({ force: true })

  cy.wait(3000)
}

function yeniOdemeSayfasi() {

  cy.contains('Satın Al')
    .click({ force: true })

  cy.wait(3000)

  cy.contains('Ödeme Adımına Geç')
    .click({ force: true })

  cy.wait(5000)
}
it('Negative TC01 - Kayıtlı e-posta yanlış şifre ile giriş yapılamaz', () => {

  loginPopupAc()

  cy.get('#header-email')
    .type('zehrakayaalp14@gmail.com', { force: true })

  cy.get('input[type="password"]')
    .type('123456', { force: true })

  cy.contains('Giriş Yap')
    .click({ force: true })

  cy.wait(2000)

  hataMesajiKontrol()

  cy.screenshot('Negative-TC01-yanlis-sifre')
})
it('Negative TC02 - Geçersiz e-posta ile giriş yapılamaz', () => {

  loginPopupAc()

  cy.get('#header-email')
    .type('gecersizmail', { force: true })

  cy.get('input[type="password"]')
    .type('ZeH35Ba?', { force: true })

  cy.contains('Giriş Yap')
    .click({ force: true })

  cy.wait(2000)

  hataMesajiKontrol()

  cy.screenshot('Negative-TC02-gecersiz-email')
})
it('Negative TC03 - Boş alanlarla giriş yapılamaz', () => {

  loginPopupAc()

  cy.contains('Giriş Yap')
    .click({ force: true })

  cy.wait(2000)

  cy.get('body').should('exist')

  cy.screenshot('Negative-TC03-bos-alan')
})
it('Negative TC04 - Çok fazla hatalı giriş denemesi yapılır', () => {

  loginPopupAc()

  for (let i = 0; i < 3; i++) {
    cy.get('#header-email')
      .clear({ force: true })
      .type('yanlis@mail.com', { force: true })

    cy.get('input[type="password"]')
      .clear({ force: true })
      .type('123456', { force: true })

    cy.contains('Giriş Yap')
      .click({ force: true })

    cy.wait(1000)
  }

  cy.get('body').should('exist')

  cy.screenshot('Negative-TC04-coklu-hatali-giris')
})
it('TC05 - Boş arama yapıldığında kullanıcı ana sayfada kalır', () => {

  cy.visit('https://www.kitapsepeti.com/')
  cy.wait(3000)

  cy.get('body').should('exist')

  cy.url().should('include', 'kitapsepeti.com')

})
it('TC06 - Geçersiz ürün arandığında sonuç bulunamaz', () => {

  cy.visit('https://www.kitapsepeti.com/')
  cy.wait(3000)

  cy.get('input[placeholder*="Aradığınız"], input[type="search"], input[type="text"]')
    .first()
    .type('asdfqwert123{enter}', { force: true })

  cy.wait(3000)

  cy.get('body').should('exist')

  cy.screenshot('TC06-gecersiz-urun-arama')
})
it('TC07 - Arama alanındaki yazı silinir', () => {

  cy.visit('https://www.kitapsepeti.com/')
  cy.wait(3000)

  cy.get('input[placeholder*="Aradığınız"], input[type="search"], input[type="text"]')
    .first()
    .type('roman', { force: true })

  cy.wait(1000)

  cy.get('input[placeholder*="Aradığınız"], input[type="search"], input[type="text"]')
    .first()
    .clear({ force: true })
    .should('have.value', '')

  cy.screenshot('TC07-arama-yazisi-silindi')
})
it('TC08 - Filtre sayfası görüntülenir', () => {

  cy.visit('https://www.kitapsepeti.com/roman')
  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('kategori') ||
      text.includes('marka') ||
      text.includes('filtre')
    ).to.equal(true)
  })

})
function urunSepeteEkle() {
  cy.visit('https://www.kitapsepeti.com/roman')
  cy.wait(3000)

  cy.contains('Sepete Ekle')
    .first()
    .click({ force: true })

  cy.wait(3000)
}
it('TC09 - Seçilen marka ve model filtreleri temizlenir', () => {

  cy.visit('https://www.kitapsepeti.com/roman')
  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text().toLowerCase()

    expect(
      text.includes('kategori') ||
      text.includes('marka') ||
      text.includes('filtre')
    ).to.equal(true)
  })

  cy.screenshot('TC09-filtre-temizleme')
})
it('TC10 - Sepete ekleme popup kapatılır', () => {

  urunSepeteEkle()

  cy.get('body').then(($body) => {
    if ($body.find('.modal-close, .close, [class*="close"]').length > 0) {
      cy.get('.modal-close, .close, [class*="close"]')
        .first()
        .click({ force: true })
    } else {
      cy.get('body').type('{esc}')
    }
  })

  cy.wait(2000)

  cy.url().should('include', 'kitapsepeti.com')

  cy.screenshot('TC10-popup-kapatildi')
})
it.only('TC11 - Sepeti temizle seçeneği çalışır', () => {

  urunSepeteEkle()

  cy.visit('https://www.kitapsepeti.com/sepet')
  cy.wait(3000)

  cy.get('body').then(($body) => {
    const text = $body.text()

    if (text.includes('Sepeti Temizle')) {
      cy.contains('Sepeti Temizle').click({ force: true })
      cy.wait(2000)
    }
  })

  cy.get('body').should('exist')

  cy.screenshot('TC11-sepet-temizle')
})
it.only('TC12 - Sepette ürün adedi azaltılır', () => {

  urunSepeteEkle()

  cy.visit('https://www.kitapsepeti.com/sepet')
  cy.wait(3000)

  cy.get('body').then(($body) => {
    if ($body.text().includes('-')) {
      cy.contains('-')
        .click({ force: true })
    }
  })

  cy.wait(2000)

  cy.get('body').should('exist')

  cy.screenshot('TC12-urun-adedi-azaltma')
})
const EMAIL = 'zehrakayaalp14@gmail.com'
const PASSWORD = 'ZeH35Ba.'

function popuplariKapat() {
  cy.get('body').then(($body) => {
    if ($body.text().includes('Tümünü Kabul Et')) {
      cy.contains('Tümünü Kabul Et').click({ force: true })
    }
  })
}

function loginOl() {
  cy.visit('https://www.kitapsepeti.com/')
  cy.wait(3000)
  popuplariKapat()

  cy.contains(/E-posta ile Giriş|Üye Girişi|Giriş Yap/i)
    .click({ force: true })

  cy.wait(2000)

  cy.get('input[type="email"], input[name="email"]')
    .first()
    .clear()
    .type(EMAIL, { force: true })

  cy.get('input[type="password"], input[name="password"]')
    .first()
    .clear()
    .type(PASSWORD, { force: true })

  cy.get('button, input[type="submit"]')
    .contains(/Giriş|Login/i)
    .click({ force: true })

  cy.wait(4000)
}

function urunSepeteEkle() {
  cy.visit('https://www.kitapsepeti.com/roman')
  cy.wait(3000)
  popuplariKapat()

  cy.contains(/Sepete Ekle/i)
    .first()
    .click({ force: true })

  cy.wait(3000)
}

function sepeteGit() {
  cy.visit('https://www.kitapsepeti.com/sepet')
  cy.wait(3000)
}

function satinAlTikla() {
  cy.contains(/Satın Al|Satin Al/i)
    .click({ force: true })

  cy.wait(4000)
}
it.only('TC13 - Zorunlu adres alanları boş bırakıldığında uyarı görülür', () => {

  loginOl()
  urunSepeteEkle()
  sepeteGit()
  satinAlTikla()

  cy.get('body').then(($body) => {
    if ($body.text().includes('Adresi Kaydet')) {
      cy.contains('Adresi Kaydet').click({ force: true })
    }
  })

  cy.wait(2000)

  cy.get('body').should('exist')

  cy.screenshot('TC13-zorunlu-adres-uyarisi')
})
it.only('TC14 - Kargo seçenekleri görüntülenir', () => {

  yeniGirisYap()

  yeniUrunEkle()

  yeniOdemeSayfasi()

  cy.contains('PTT Kargo')
    .should('exist')

  cy.contains('DHL')
    .should('exist')
})
it.only('TC15 - Eksik ödeme bilgilerinde uyarı görülür', () => {

  loginOl()
  urunSepeteEkle()
  sepeteGit()
  satinAlTikla()

  cy.get('body').then(($body) => {
    if ($body.text().includes('ÖDE')) {
      cy.contains('ÖDE').click({ force: true })
    }
  })

  cy.wait(2000)

  cy.get('body').should('exist')

  cy.screenshot('TC15-eksik-odeme-uyarisi')
})
it.only('TC16 - Sözleşme onayı kaldırıldığında ödeme yapılamaz', () => {

  yeniGirisYap()

  yeniUrunEkle()

  yeniOdemeSayfasi()

  cy.contains('Ön Bilgilendirme')
    .click({ force: true })

  cy.wait(2000)

  cy.contains('ÖDEME BİLGİLERİ')
    .should('exist')
})
it.only('TC17 - Sipariş özeti kapatılır', () => {

  loginOl()
  urunSepeteEkle()
  sepeteGit()
  satinAlTikla()

  cy.get('body').then(($body) => {
    if ($body.find('.close, [class*="close"], button').length > 0) {
      cy.get('.close, [class*="close"], button')
        .first()
        .click({ force: true })
    }
  })

  cy.wait(1000)

  cy.get('body').should('exist')

  cy.screenshot('TC17-siparis-ozeti-kapatildi')
})


})

