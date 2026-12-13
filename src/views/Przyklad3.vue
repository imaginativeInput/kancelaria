<!--
  Przykład 3 · Gabinet
  Generated from:
    desktop: H3 + A3 + C3 · Gabinet — desktop 1440-html/hero/H3-Gabinet.dc.html
    phone:   H3 + A3 + C3 · Gabinet — phone 390-html/hero/H3-Gabinet-mobile.dc.html
  The phone layout is rendered below the breakpoint from useIsMobile(), the desktop layout above it.
-->
<template>
  <div v-if="isMobile" class="p3-m">
    <div class="k3">
      <div style="max-width: 480px; margin: 0 auto">

        <SiteNavMobile theme="p3" :sections="NAV_SECTIONS" />

        <section>
          <div style="position: relative; height: 360px">
            <img src="../assets/h3/9a342f5d0d26fec9060769a7f28c4518.jpg" alt="Gabinet kancelarii z biblioteką i biurkiem" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 45% 50%">
            <svg viewBox="0 0 390 60" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: -1px; width: 100%; height: 60px">
              <path d="M0 22 C 90 22, 130 52, 210 52 S 330 30, 390 34 V60 H0 Z" fill="#F4F1EC"></path>
              <path d="M0 10 C 90 10, 130 40, 210 40 S 330 18, 390 22" fill="none" stroke="#B59468" stroke-width="1" vector-effect="non-scaling-stroke"></path>
            </svg>
          </div>
          <div style="padding: 12px 20px 44px">
            <h1 class="disp" style="font-size: 44px; font-weight: 400; line-height: 1.06; letter-spacing: -0.015em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
            <p style="margin-top: 20px; font-size: 17px; line-height: 1.6; color: #5E5357">Pomagamy osobom prywatnym i&nbsp;małym firmom w&nbsp;Piasecznie. Pierwsza rozmowa pozwala ocenić sytuację i&nbsp;zaplanować dalsze kroki.</p>
            <a class="btn" href="#kontakt" style="margin-top: 26px; min-height: 56px; font-size: 16px">Umów konsultację</a>
            <p style="margin-top: 20px; padding: 14px 16px; background: #EAE3D8; font-size: 16px; line-height: 1.5">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302" style="color: #6A1E28">+48 786 433 302</a></p>
            <div style="margin-top: 26px; display: flex; flex-direction: column; gap: 4px; font-size: 15px; color: #5E5357">
              <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117, 05-500 Piaseczno</p>
              <p>pon.–pt. 9:00–17:00</p>
            </div>
          </div>
        </section>
      </div>

      <section id="kancelaria" class="about" aria-labelledby="m3-h" style="background: #5C1922; color: #F4F1EC">
        <svg viewBox="0 0 390 72" preserveAspectRatio="none" aria-hidden="true" style="display: block; width: 100%; height: 72px">
          <path d="M0 0 H390 V18 C 300 18, 260 54, 180 54 S 60 30, 0 36 Z" fill="#F4F1EC"></path>
          <path d="M390 28 C 300 28, 260 64, 180 64 S 60 40, 0 46" fill="none" stroke="#C8A56F" stroke-width="1" vector-effect="non-scaling-stroke"></path>
        </svg>
        <div style="max-width: 480px; margin: 0 auto; padding: 28px 20px 72px">
          <h2 id="m3-h" class="disp" style="font-size: 34px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Na zgłoszenie odpowiadamy w&nbsp;ciągu dwóch dni roboczych.</h2>
          <p style="margin-top: 26px; font-size: 17px; line-height: 1.7; color: #E5D9D2">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Prowadzimy sprawy osób prywatnych i&nbsp;małych firm, przed sądem i&nbsp;poza nim. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
          <p style="margin-top: 14px; font-size: 17px; line-height: 1.7; color: #E5D9D2">Każdą sprawę od początku do końca prowadzi jeden prawnik. Przed rozpoczęciem pracy ustalamy na piśmie zakres usług i&nbsp;wysokość wynagrodzenia.</p>
          <div style="margin-top: 36px; position: relative; aspect-ratio: 5 / 6">
            <img src="../assets/h3/d642dda7d62efbf46fa26df378a38d32.jpg" alt="Biblioteka z lampą, fotelem i biurkiem" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
            <svg viewBox="0 0 350 52" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; left: 0; right: 0; top: -1px; width: 100%; height: 52px">
              <path d="M0 0 H350 V10 C 270 10, 230 36, 160 36 S 50 18, 0 22 Z" fill="#5C1922"></path>
              <path d="M350 20 C 270 20, 230 46, 160 46 S 50 28, 0 32" fill="none" stroke="#C8A56F" stroke-width="1" vector-effect="non-scaling-stroke"></path>
            </svg>
          </div>
          <a class="nl" href="#kontakt" style="margin-top: 22px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
        </div>
      </section>

      <section id="zespol" class="team" aria-labelledby="mt3-h">
        <div style="max-width: 480px; margin: 0 auto; padding: 64px 20px 72px">
          <h2 id="mt3-h" class="disp" style="font-size: 34px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Zespół Adwokatów</h2>
          <img class="team-photo" src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">

          <article class="lawyer" v-slide-in aria-labelledby="mt3-jp">
            <h3 id="mt3-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat, prowadzi kancelarię</p>
                <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński">
            </div>
          </article>

          <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="mt3-wq">
            <h3 id="mt3-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat</p>
                <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader">
            </div>
          </article>

          <article class="lawyer" v-slide-in aria-labelledby="mt3-brk">
            <h3 id="mt3-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat</p>
                <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon">
            </div>
          </article>
        </div>
      </section>

      <section id="kontakt" aria-labelledby="mc3-h" style="background: #F4F1EC">
        <svg viewBox="0 0 390 72" preserveAspectRatio="none" aria-hidden="true" style="display: block; width: 100%; height: 72px">
          <path d="M0 0 H390 V30 C 300 30, 260 62, 180 62 S 60 40, 0 46 Z" fill="#5C1922"></path>
          <path d="M390 18 C 300 18, 260 50, 180 50 S 60 28, 0 34" fill="none" stroke="#C8A56F" stroke-width="1" vector-effect="non-scaling-stroke"></path>
        </svg>
        <div style="max-width: 480px; margin: 0 auto; padding: 32px 20px 0">
          <h2 id="mc3-h" class="disp" style="font-size: 34px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Kontakt</h2>
          <p style="margin-top: 16px; font-size: 17px; line-height: 1.6; color: #5E5357">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
          <dl style="margin-top: 28px; display: flex; flex-direction: column; gap: 18px">
            <div>
              <dt class="f-dt">Adres</dt>
              <dd class="f-dd">ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br>05-500 Piaseczno</dd>
              <dd><a class="ul" href="https://www.google.com/maps/search/?api=1&amp;query=ul.%20Ko%C5%9Bciuszki%2033%2C%2005-500%20Piaseczno" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; color: #6A1E28">Pokaż na mapie</a></dd>
            </div>
            <div>
              <dt class="f-dt">Telefon</dt>
              <dd><a class="tel" href="tel:+48786433302" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 17px">+48 786 433 302</a></dd>
            </div>
            <div>
              <dt class="f-dt">E-mail</dt>
              <dd><a class="ul" href="mailto:kancelaria.jakubpyszynski@gmail.com" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 17px"><span>kancelaria.jakubpyszynski<wbr>@gmail.com</span></a></dd>
            </div>
            <div>
              <dt class="f-dt">Godziny pracy</dt>
              <dd class="f-dd">pon.–pt. 9:00–17:00</dd>
            </div>
          </dl>
          <p style="margin-top: 28px; font-size: 15px; line-height: 1.6; color: #5E5357">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>

          <form @submit.prevent aria-labelledby="mc3-f" style="margin: 40px -20px 0; padding: 32px 20px 44px; background: #FBFAF7">
            <h3 id="mc3-f" class="disp" style="margin: 0; font-size: 28px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 10px; font-size: 17px; line-height: 1.6; color: #5E5357">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 20px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302" style="color: #6A1E28">+48 786 433 302</a></p>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc3-name">Imię i&nbsp;nazwisko</label><input id="mc3-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="mc3-email">Adres e-mail</label><input id="mc3-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="mc3-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="mc3-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="mc3-tel-h"></div><p id="mc3-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="mc3-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="mc3-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc3-type">Rodzaj sprawy</label><div style="position: relative"><select id="mc3-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 24px"><label class="f-choice"><input type="radio" name="mc3-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="mc3-term">Nie</label><label class="f-choice"><input type="radio" name="mc3-term">Nie wiem</label></div></fieldset>
                <div><label class="f-label" for="mc3-desc">Krótki opis sprawy</label><textarea id="mc3-desc" class="f-input" maxlength="1000" required="required" aria-describedby="mc3-desc-c mc3-desc-h"></textarea><p id="mc3-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="mc3-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div><label class="f-label" for="mc3-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="mc3-party" class="f-input" type="text" aria-describedby="mc3-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="mc3-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 32px">
              <p style="font-size: 15px; line-height: 1.6; color: #5E5357">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
              <a class="ul" href="#" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600; color: #6A1E28">Pełna informacja o&nbsp;przetwarzaniu danych</a>
              <label class="f-choice" style="display: flex; align-items: flex-start; margin-top: 8px; font-size: 16px; line-height: 1.5"><input type="checkbox" required="required" style="margin-top: 2px"><span>Potwierdzam zapoznanie się z&nbsp;informacją o&nbsp;przetwarzaniu danych osobowych.</span></label>
              <div class="f-captcha" style="margin-top: 22px">Miejsce na CAPTCHA</div>
              <button type="button" class="btn" style="margin-top: 20px; width: 100%; min-height: 56px; border: 0; font-family: inherit; font-size: 16px; cursor: pointer">Wyślij zgłoszenie</button>
            </div>
          </form>
        </div>
      </section>

    </div>
  </div>
  <div v-else class="p3-d">
    <div class="k3" style="display: flex; flex-direction: column">

      <section class="hero-sec" style="min-height: 900px; position: relative; display: flex; flex-direction: column; overflow: hidden">
        <div class="photo" style="position: absolute; top: 0; right: 0; bottom: 0; width: 52%">
          <img src="../assets/h3/9a342f5d0d26fec9060769a7f28c4518.jpg" alt="Gabinet kancelarii z biblioteką i biurkiem" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 40% 50%">
          <svg class="wave" viewBox="0 0 140 900" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; top: 0; left: -1px; width: 140px; height: 100%">
            <path d="M0 0 H104 C 104 150, 26 250, 28 420 S 112 700, 96 900 H0 Z" fill="#F4F1EC"></path>
            <path d="M118 0 C 118 150, 40 250, 42 420 S 126 700, 110 900" fill="none" stroke="#B59468" stroke-width="1" vector-effect="non-scaling-stroke"></path>
          </svg>
        </div>

        <SiteNavDesktop theme="p3" :sections="NAV_SECTIONS" />

        <main class="pad" style="position: relative; z-index: 1; flex: 1; width: 100%; max-width: 700px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding: 84px 72px 52px">
          <div>
            <h1 class="disp hd" style="font-size: 72px; font-weight: 400; line-height: 1.06; letter-spacing: -0.015em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
            <p style="margin-top: 30px; max-width: 470px; font-size: 18px; line-height: 1.6; color: #5E5357">Pomagamy osobom prywatnym i&nbsp;małym firmom w&nbsp;Piasecznie. Pierwsza rozmowa pozwala ocenić sytuację i&nbsp;zaplanować dalsze kroki.</p>
            <a class="btn" href="#kontakt" style="margin-top: 38px; min-height: 58px; padding: 0 30px; font-size: 16px">Umów konsultację</a>
          </div>
          <p style="max-width: 500px; padding: 16px 20px; background: #EAE3D8; font-size: 16px; line-height: 1.5">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302" style="color: #6A1E28">+48 786 433 302</a></p>
        </main>

        <aside class="card" aria-label="Adres kancelarii" style="position: absolute; z-index: 2; right: 72px; bottom: 56px; width: 290px; background: #F4F1EC; padding: 20px 24px; display: flex; flex-direction: column; gap: 6px">
          <p style="font-size: 16px; line-height: 1.5">ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br>05-500 Piaseczno</p>
          <p style="font-size: 15px; color: #5E5357">pon.–pt. 9:00–17:00</p>
        </aside>
      </section>

      <section id="kancelaria" class="about" aria-labelledby="a3-h" style="background: #5C1922; color: #F4F1EC">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" style="display: block; width: 100%; height: 120px">
          <path d="M0 0 H1440 V34 C 1100 34, 980 92, 700 92 S 260 50, 0 62 Z" fill="#F4F1EC"></path>
          <path d="M1440 48 C 1100 48, 980 106, 700 106 S 260 64, 0 76" fill="none" stroke="#C8A56F" stroke-width="1" vector-effect="non-scaling-stroke"></path>
        </svg>
        <div class="g12 pad" style="display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; padding: 56px 72px 120px">
          <div style="grid-column: 1 / span 6">
            <h2 id="a3-h" class="disp st" style="font-size: 54px; font-weight: 400; line-height: 1.08; letter-spacing: -0.015em">Na zgłoszenie odpowiadamy w&nbsp;ciągu dwóch dni roboczych.</h2>
            <p style="margin-top: 36px; max-width: 540px; font-size: 18px; line-height: 1.7; color: #E5D9D2">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Prowadzimy sprawy osób prywatnych i&nbsp;małych firm, przed sądem i&nbsp;poza nim. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
            <p style="margin-top: 16px; max-width: 540px; font-size: 18px; line-height: 1.7; color: #E5D9D2">Każdą sprawę od początku do końca prowadzi jeden prawnik. Przed rozpoczęciem pracy ustalamy na piśmie zakres usług i&nbsp;wysokość wynagrodzenia.</p>
            <a class="nl" href="#kontakt" style="margin-top: 24px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
          </div>
          <div style="grid-column: 8 / span 5; position: relative; min-height: 560px">
            <img src="../assets/h3/d642dda7d62efbf46fa26df378a38d32.jpg" alt="Biblioteka z lampą, fotelem i biurkiem" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%">
            <svg viewBox="0 0 90 600" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; top: 0; left: -1px; width: 90px; height: 100%">
              <path d="M0 0 H70 C 70 120, 16 200, 18 320 S 80 500, 62 600 H0 Z" fill="#5C1922"></path>
              <path d="M80 0 C 80 120, 26 200, 28 320 S 88 500, 72 600" fill="none" stroke="#C8A56F" stroke-width="1" vector-effect="non-scaling-stroke"></path>
            </svg>
          </div>
        </div>
      </section>

      <section id="zespol" class="team pad" aria-labelledby="t3-h" style="padding: 120px 72px 128px">
        <h2 id="t3-h" class="disp st" style="text-align: center; font-size: 54px; font-weight: 400; line-height: 1.08; letter-spacing: -0.015em">Zespół Adwokatów</h2>
        <img class="team-photo" src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">

        <article class="lawyer" v-slide-in aria-labelledby="t3-jp">
          <div class="lawyer-txt">
            <h3 id="t3-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
            <p class="lawyer-role">adwokat, prowadzi kancelarię</p>
            <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
          </div>
          <img class="lawyer-img" src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński">
        </article>

        <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="t3-wq">
          <div class="lawyer-txt">
            <h3 id="t3-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
            <p class="lawyer-role">adwokat</p>
            <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
          </div>
          <img class="lawyer-img" src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader">
        </article>

        <article class="lawyer" v-slide-in aria-labelledby="t3-brk">
          <div class="lawyer-txt">
            <h3 id="t3-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
            <p class="lawyer-role">adwokat</p>
            <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
          </div>
          <img class="lawyer-img" src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon">
        </article>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="c3-h" style="background: #F4F1EC">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" style="display: block; width: 100%; height: 120px">
          <path d="M0 0 H1440 V52 C 1120 52, 1000 104, 720 104 S 280 62, 0 74 Z" fill="#5C1922"></path>
          <path d="M1440 38 C 1120 38, 1000 90, 720 90 S 280 48, 0 60" fill="none" stroke="#C8A56F" stroke-width="1" vector-effect="non-scaling-stroke"></path>
        </svg>
        <div class="cgrid pad" style="display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-items: start; padding: 64px 72px 128px">
          <div style="grid-column: 1 / span 4">
            <h2 id="c3-h" class="disp st" style="font-size: 54px; font-weight: 400; line-height: 1.08; letter-spacing: -0.015em">Kontakt</h2>
            <p style="margin-top: 20px; font-size: 18px; line-height: 1.6; color: #5E5357">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
            <dl style="margin-top: 40px; display: flex; flex-direction: column; gap: 22px">
              <div>
                <dt class="f-dt">Adres</dt>
                <dd class="f-dd">ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br>05-500 Piaseczno</dd>
                <dd><a class="ul" href="https://www.google.com/maps/search/?api=1&amp;query=ul.%20Ko%C5%9Bciuszki%2033%2C%2005-500%20Piaseczno" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; color: #6A1E28">Pokaż na mapie</a></dd>
              </div>
              <div>
                <dt class="f-dt">Telefon</dt>
                <dd><a class="tel" href="tel:+48786433302" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 18px">+48 786 433 302</a></dd>
              </div>
              <div>
                <dt class="f-dt">E-mail</dt>
                <dd><a class="ul" href="mailto:kancelaria.jakubpyszynski@gmail.com" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 18px"><span>kancelaria.jakubpyszynski<wbr>@gmail.com</span></a></dd>
              </div>
              <div>
                <dt class="f-dt">Godziny pracy</dt>
                <dd class="f-dd">pon.–pt. 9:00–17:00</dd>
              </div>
            </dl>
            <p style="margin-top: 36px; max-width: 360px; font-size: 15px; line-height: 1.6; color: #5E5357">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>
          </div>

          <form @submit.prevent class="f-panel" aria-labelledby="c3-f" style="grid-column: 6 / span 7; padding: 48px; background: #FBFAF7">
            <h3 id="c3-f" class="disp" style="margin: 0; font-size: 32px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 12px; font-size: 17px; line-height: 1.6; color: #5E5357">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 24px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302" style="color: #6A1E28">+48 786 433 302</a></p>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c3-name">Imię i&nbsp;nazwisko</label><input id="c3-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="c3-email">Adres e-mail</label><input id="c3-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="c3-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="c3-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="c3-tel-h"></div><p id="c3-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c3-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="c3-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c3-type">Rodzaj sprawy</label><div style="position: relative"><select id="c3-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c3-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="c3-term">Nie</label><label class="f-choice"><input type="radio" name="c3-term">Nie wiem</label></div></fieldset>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c3-desc">Krótki opis sprawy</label><textarea id="c3-desc" class="f-input" maxlength="1000" required="required" aria-describedby="c3-desc-c c3-desc-h"></textarea><p id="c3-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="c3-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c3-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="c3-party" class="f-input" type="text" aria-describedby="c3-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="c3-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 40px">
              <p style="font-size: 15px; line-height: 1.6; color: #5E5357">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
              <a class="ul" href="#" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600; color: #6A1E28">Pełna informacja o&nbsp;przetwarzaniu danych</a>
              <label class="f-choice" style="display: flex; align-items: flex-start; margin-top: 8px; font-size: 16px; line-height: 1.5"><input type="checkbox" required="required" style="margin-top: 2px"><span>Potwierdzam zapoznanie się z&nbsp;informacją o&nbsp;przetwarzaniu danych osobowych.</span></label>
              <div style="margin-top: 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 20px 24px">
                <div class="f-captcha">Miejsce na CAPTCHA</div>
                <button type="button" class="btn" style="min-height: 56px; padding: 0 30px; border: 0; font-family: inherit; font-size: 16px; cursor: pointer">Wyślij zgłoszenie</button>
              </div>
            </div>
          </form>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import '../assets/h3/fonts/fonts.css';
import { useIsMobile } from '../composables/useIsMobile';
import { useBodyBackground } from '../composables/useBodyBackground';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { vSlideIn } from '../directives/slideIn';

const isMobile = useIsMobile();
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['kancelaria', 'zespol', 'kontakt'];
useBodyBackground(isMobile, { desktop: '#F4F1EC', mobile: '#F4F1EC' });
</script>

<style>
/* ── Desktop (≥ breakpoint) ─────────────────────────────── */
.p3-d{margin:0;background:#F4F1EC;min-height:100vh}
.p3-d .k3{font-family:'Schibsted Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#1D1416;background:#F4F1EC;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p3-d .k3 *{box-sizing:border-box}
.p3-d .k3 h1,.p3-d .k3 h2,.p3-d .k3 p,.p3-d .k3 ul{margin:0}
.p3-d .k3 ul{padding:0;list-style:none}
.p3-d .k3 a{color:inherit}
.p3-d .k3 .disp{font-family:'Poltawski Nowy',Georgia,'Times New Roman',serif}
.p3-d .k3 .nl{text-decoration:none;text-underline-offset:7px;text-decoration-thickness:1px}
.p3-d .k3 .nl:hover{text-decoration:underline}
.p3-d .k3 .btn{display:inline-flex;align-items:center;background:#6A1E28;color:#F4F1EC;text-decoration:none;font-weight:500;border-radius:2px}
.p3-d .k3 .btn:hover{background:#561720}
.p3-d .k3 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p3-d .k3 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p3-d .k3 fieldset{margin:0;padding:0;border:0;min-width:0}
.p3-d .k3 legend{padding:0}
.p3-d .k3 dl,.p3-d .k3 dd{margin:0}
.p3-d .k3 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p3-d .k3 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p3-d .k3 .f-opt{font-weight:400;color:#5E5357}
.p3-d .k3 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#5E5357}
.p3-d .k3 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #8A7E83;border-radius:2px;background:#FFFFFF;color:#1D1416;font:inherit;font-size:17px;line-height:1.4}
.p3-d .k3 textarea.f-input{min-height:150px;resize:vertical}
.p3-d .k3 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p3-d .k3 .f-tel{display:flex;margin-top:8px}
.p3-d .k3 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #8A7E83;border-right:0;border-radius:2px 0 0 2px;background:#F1ECE4;font-size:17px}
.p3-d .k3 .f-tel .f-input{margin-top:0;border-radius:0 2px 2px 0}
.p3-d .k3 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p3-d .k3 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#6A1E28}
.p3-d .k3 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:#6A1E28;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p3-d .k3 .f-urgent{padding:14px 16px;background:#EAE3D8;font-size:16px;line-height:1.5}
.p3-d .k3 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#F4E8D0;font-size:16px;line-height:1.5}
.p3-d .k3 .f-warn svg{flex:none;margin-top:2px;color:#7A5520}
.p3-d .k3 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #8A7E83;font-size:14px;color:#5E5357}
.p3-d .k3 .f-dt{font-size:15px;color:#5E5357}
.p3-d .k3 .f-dd{margin-top:4px;font-size:18px;line-height:1.5}
@media (max-width:900px){.p3-d .k3 .f-grid,.p3-d .k3 .cgrid{grid-template-columns:minmax(0,1fr)!important}.p3-d .k3 .cgrid>*{grid-column:auto!important}.p3-d .k3 .f-panel{padding:28px 20px!important}}
.p3-d .k3 :focus-visible{outline:2px solid #6A1E28;outline-offset:4px}
.p3-d .k3 .about :focus-visible{outline-color:#F4F1EC}
@media (max-width:900px){.p3-d .k3 .photo{position:relative!important;width:100%!important;height:420px;order:3}.p3-d .k3 .wave{display:none}.p3-d .k3 .card{display:none}.p3-d .k3 .hd{font-size:56px!important}.p3-d .k3 .g12{grid-template-columns:minmax(0,1fr)!important;row-gap:32px}.p3-d .k3 .g12>*{grid-column:auto!important}.p3-d .k3 .st{font-size:34px!important}}
@media (max-width:560px){.p3-d .k3 .pad{padding-left:20px!important;padding-right:20px!important}.p3-d .k3 .hd{font-size:42px!important}}

/* Team: heading, group photo under a dome, then one row per lawyer with text and an arched portrait on alternating sides; gold hairlines echo the waves */
.p3-d .k3 .team-photo{display:block;width:min(100%,960px);height:auto;margin:72px auto 0;padding-top:4%;border-radius:50% 50% 0 0/34% 34% 0 0;background:radial-gradient(120% 85% at 50% 22%,#F3ECE6 0%,#DCCBC2 100%);outline:1px solid #C8A56F;outline-offset:10px}
.p3-d .k3 .lawyer{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;align-items:center;margin-top:112px}
.p3-d .k3 .lawyer-txt{grid-column:1/span 6;grid-row:1}
.p3-d .k3 .lawyer-img{grid-column:8/span 4;grid-row:1}
.p3-d .k3 .lawyer--flip .lawyer-txt{grid-column:7/span 6}
.p3-d .k3 .lawyer--flip .lawyer-img{grid-column:2/span 4}
/* The text of a row hugs the middle column, as in the flipped rows, so its gap to the portrait does not grow on wide screens */
.p3-d .k3 .lawyer:not(.lawyer--flip) .lawyer-txt{justify-self:end}
.p3-d .k3 .lawyer-img{display:block;width:100%;height:auto;padding-top:14%;border-radius:999px 999px 0 0;background:radial-gradient(120% 85% at 50% 22%,#F3ECE6 0%,#DCCBC2 100%);outline:1px solid #C8A56F;outline-offset:10px}
.p3-d .k3 .lawyer-name{margin:0;font-size:40px;font-weight:400;line-height:1.12;color:#5C1922}
.p3-d .k3 .lawyer-role{margin-top:10px;font-size:16px;line-height:1.5;color:#5E5357}
.p3-d .k3 .lawyer-bio{margin-top:24px;max-width:460px;font-size:18px;line-height:1.7}
@media (max-width:900px){.p3-d .k3 .lawyer{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;margin-top:72px}.p3-d .k3 .lawyer-txt,.p3-d .k3 .lawyer--flip .lawyer-img{grid-column:1}.p3-d .k3 .lawyer-img,.p3-d .k3 .lawyer--flip .lawyer-txt{grid-column:2}.p3-d .k3 .lawyer-name{font-size:30px}}

/* ── Phone (< breakpoint) ───────────────────────────────── */
.p3-m{margin:0;background:#F4F1EC;min-height:100vh}
.p3-m .k3{font-family:'Schibsted Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#1D1416;background:#F4F1EC;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p3-m .k3 *{box-sizing:border-box}
.p3-m .k3 h1,.p3-m .k3 h2,.p3-m .k3 p,.p3-m .k3 ul{margin:0}
.p3-m .k3 ul{padding:0;list-style:none}
.p3-m .k3 a{color:inherit}
.p3-m .k3 .disp{font-family:'Poltawski Nowy',Georgia,'Times New Roman',serif}
.p3-m .k3 .nl{text-decoration:none;text-underline-offset:6px;text-decoration-thickness:1px}
.p3-m .k3 .btn{display:flex;align-items:center;justify-content:center;background:#6A1E28;color:#F4F1EC;text-decoration:none;font-weight:500;border-radius:2px}
.p3-m .k3 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p3-m .k3 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p3-m .k3 fieldset{margin:0;padding:0;border:0;min-width:0}
.p3-m .k3 legend{padding:0}
.p3-m .k3 dl,.p3-m .k3 dd{margin:0}
.p3-m .k3 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p3-m .k3 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p3-m .k3 .f-opt{font-weight:400;color:#5E5357}
.p3-m .k3 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#5E5357}
.p3-m .k3 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #8A7E83;border-radius:2px;background:#FFFFFF;color:#1D1416;font:inherit;font-size:17px;line-height:1.4}
.p3-m .k3 textarea.f-input{min-height:150px;resize:vertical}
.p3-m .k3 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p3-m .k3 .f-tel{display:flex;margin-top:8px}
.p3-m .k3 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #8A7E83;border-right:0;border-radius:2px 0 0 2px;background:#F1ECE4;font-size:17px}
.p3-m .k3 .f-tel .f-input{margin-top:0;border-radius:0 2px 2px 0}
.p3-m .k3 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p3-m .k3 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#6A1E28}
.p3-m .k3 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:#6A1E28;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p3-m .k3 .f-urgent{padding:14px 16px;background:#EAE3D8;font-size:16px;line-height:1.5}
.p3-m .k3 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#F4E8D0;font-size:16px;line-height:1.5}
.p3-m .k3 .f-warn svg{flex:none;margin-top:2px;color:#7A5520}
.p3-m .k3 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #8A7E83;font-size:14px;color:#5E5357}
.p3-m .k3 .f-dt{font-size:15px;color:#5E5357}
.p3-m .k3 .f-dd{margin-top:4px;font-size:17px;line-height:1.5}
.p3-m .k3 :focus-visible{outline:2px solid #6A1E28;outline-offset:4px}
.p3-m .k3 .about :focus-visible{outline-color:#F4F1EC}
/* Team: heading, group photo under a dome, then a section per lawyer: name across the top, below it text and an arched portrait on alternating sides */
.p3-m .k3 .team-photo{display:block;width:100%;height:auto;margin-top:36px;padding-top:5%;border-radius:50% 50% 0 0/30% 30% 0 0;background:radial-gradient(120% 85% at 50% 22%,#F3ECE6 0%,#DCCBC2 100%);outline:1px solid #C8A56F;outline-offset:6px}
.p3-m .k3 .lawyer{margin-top:56px}
.p3-m .k3 .lawyer-name{margin:0;font-size:26px;font-weight:400;line-height:1.15;color:#5C1922}
.p3-m .k3 .lawyer-pic{display:block;width:100%;height:auto;padding-top:14%;border-radius:999px 999px 0 0;background:radial-gradient(120% 85% at 50% 22%,#F3ECE6 0%,#DCCBC2 100%);outline:1px solid #C8A56F;outline-offset:5px}
.p3-m .k3 .lawyer-row{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:24px;align-items:center}
.p3-m .k3 .lawyer--flip .lawyer-pic{order:-1}
.p3-m .k3 .lawyer-role{font-size:14px;line-height:1.45;color:#5E5357}
.p3-m .k3 .lawyer-bio{margin-top:10px;font-size:15px;line-height:1.6}
/* Room below the form for the up button (components/nav/NavUp.vue) */
.p3-m .k3 #kontakt{padding-bottom:48px}
</style>
