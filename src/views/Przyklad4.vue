<!--
  Przykład 4 · Temida
  Generated from:
    desktop: H4 + A4 + C4 · Temida — desktop 1440-html/hero/H4-Temida.dc.html
    phone:   H4 + A4 + C4 · Temida — phone 390-html/hero/H4-Temida-mobile.dc.html
  The phone layout is rendered below the breakpoint from useIsMobile(), the desktop layout above it.
-->
<template>
  <div v-if="isMobile" class="p4-m">
    <div class="k4">
    <div style="max-width: 480px; margin: 0 auto">

      <SiteNavMobile theme="p4" :sections="NAV_SECTIONS" />

      <section style="padding: 20px 20px 52px">
        <div style="position: relative; height: 440px; overflow: hidden; background: #A39D96">
          <img src="../assets/h4/499ed6dd3b4d003a22e07fab40b4a4ef.jpg" alt="Brązowa figura Temidy z wagą" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 100% 100%">
        </div>
        <h1 class="disp" style="margin-top: 30px; font-size: 54px; font-weight: 300; line-height: 1.02; letter-spacing: -0.02em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
        <p style="margin-top: 20px; font-size: 17px; line-height: 1.6; color: #2B2622">Prowadzimy sprawy rodzinne, karne, cywilne i&nbsp;spadkowe osób prywatnych oraz małych firm.</p>
        <a class="btn" href="#kontakt" style="margin-top: 28px; min-height: 56px; font-size: 16px">Umów konsultację</a>
        <a href="tel:+48786433302" style="margin-top: 10px; display: flex; justify-content: center; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-underline-offset: 6px; text-decoration-thickness: 1px">+48 786 433 302</a>
        <div style="margin-top: 22px; display: flex; flex-direction: column; gap: 4px; font-size: 15px; color: #2B2622">
          <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117, 05-500 Piaseczno</p>
          <p>pon.–pt. 9:00–17:00</p>
        </div>
      </section>

      <section id="kancelaria" aria-labelledby="m4-h" style="padding: 8px 20px 72px">
        <h2 id="m4-h" class="disp" style="font-size: 34px; font-weight: 300; line-height: 1.12; letter-spacing: -0.02em">Zakres pracy i&nbsp;wynagrodzenie ustalamy na piśmie, zanim zaczniemy działać w&nbsp;sprawie.</h2>
        <p style="margin-top: 24px; font-size: 17px; line-height: 1.7; color: #4A433D">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Reprezentujemy osoby prywatne i&nbsp;małe firmy przed sądami i&nbsp;urzędami. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
        <p style="margin-top: 14px; font-size: 17px; line-height: 1.7; color: #4A433D">Każdą sprawę prowadzi jeden prawnik, który pozostaje Państwa stałym kontaktem. Na zgłoszenie odpowiadamy w&nbsp;ciągu 2&nbsp;dni roboczych.</p>
        <figure style="margin: 40px -20px 0">
          <img src="../assets/h4/6df9ac33301ec2fd8a42609f1f52951f.jpg" alt="Korynckie głowice kolumn" style="display: block; width: 100%; aspect-ratio: 2 / 1; object-fit: cover">
        </figure>
      </section>

      <section id="zespol" class="team" aria-labelledby="mt4-h" style="padding: 0 20px 72px">
        <div class="team-in">
          <h2 id="mt4-h" class="disp" style="font-size: 34px; font-weight: 300; line-height: 1.12; letter-spacing: -0.02em">Zespół Adwokatów</h2>
          <img class="team-photo" src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">

          <article class="lawyer" v-slide-in aria-labelledby="mt4-jp">
            <h3 id="mt4-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat, prowadzi kancelarię<br>Izba Adwokacka w&nbsp;Warszawie</p>
                <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński">
            </div>
          </article>

          <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="mt4-wq">
            <h3 id="mt4-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat</p>
                <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader">
            </div>
          </article>

          <article class="lawyer" v-slide-in aria-labelledby="mt4-brk">
            <h3 id="mt4-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat</p>
                <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon">
            </div>
          </article>
          <a class="nl" href="#kontakt" style="margin-top: 40px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
        </div>
      </section>

    </div>

      <section id="kontakt" aria-labelledby="mc4-h" style="background: #DCD6CE">
        <div style="max-width: 480px; margin: 0 auto; padding: 56px 20px 0">
          <h2 id="mc4-h" class="disp" style="font-size: 38px; font-weight: 300; line-height: 1.05; letter-spacing: -0.02em">Kontakt</h2>
          <p style="margin-top: 16px; font-size: 17px; line-height: 1.6; color: #4A433D">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
          <dl style="margin-top: 28px; display: flex; flex-direction: column; gap: 18px">
            <div>
              <dt class="f-dt">Adres</dt>
              <dd class="f-dd">ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br>05-500 Piaseczno</dd>
              <dd><a class="ul" href="https://www.google.com/maps/search/?api=1&amp;query=ul.%20Ko%C5%9Bciuszki%2033%2C%2005-500%20Piaseczno" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600">Pokaż na mapie</a></dd>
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
          <p style="margin-top: 28px; font-size: 15px; line-height: 1.6; color: #4A433D">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>

          <form @submit.prevent aria-labelledby="mc4-f" style="margin: 40px -20px 0; padding: 32px 20px 44px; background: #ECE8E2">
            <h3 id="mc4-f" class="disp" style="margin: 0; font-size: 29px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 10px; font-size: 17px; line-height: 1.6; color: #4A433D">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 20px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc4-name">Imię i&nbsp;nazwisko</label><input id="mc4-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="mc4-email">Adres e-mail</label><input id="mc4-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="mc4-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="mc4-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="mc4-tel-h"></div><p id="mc4-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="mc4-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="mc4-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc4-type">Rodzaj sprawy</label><div style="position: relative"><select id="mc4-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 24px"><label class="f-choice"><input type="radio" name="mc4-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="mc4-term">Nie</label><label class="f-choice"><input type="radio" name="mc4-term">Nie wiem</label></div></fieldset>
                <div><label class="f-label" for="mc4-desc">Krótki opis sprawy</label><textarea id="mc4-desc" class="f-input" maxlength="1000" required="required" aria-describedby="mc4-desc-c mc4-desc-h"></textarea><p id="mc4-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="mc4-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div><label class="f-label" for="mc4-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="mc4-party" class="f-input" type="text" aria-describedby="mc4-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="mc4-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 32px">
              <p style="font-size: 15px; line-height: 1.6; color: #4A433D">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
              <a class="ul" href="#" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">Pełna informacja o&nbsp;przetwarzaniu danych</a>
              <label class="f-choice" style="display: flex; align-items: flex-start; margin-top: 8px; font-size: 16px; line-height: 1.5"><input type="checkbox" required="required" style="margin-top: 2px"><span>Potwierdzam zapoznanie się z&nbsp;informacją o&nbsp;przetwarzaniu danych osobowych.</span></label>
              <div class="f-captcha" style="margin-top: 22px">Miejsce na CAPTCHA</div>
              <button type="button" class="btn" style="margin-top: 20px; width: 100%; min-height: 56px; border: 0; font-family: inherit; font-size: 16px; cursor: pointer">Wyślij zgłoszenie</button>
            </div>
          </form>
        </div>
      </section>

    </div>
  </div>
  <div v-else class="p4-d">
    <div class="k4" style="display: flex; flex-direction: column">

      <section class="hero-sec" style="min-height: 900px; position: relative; display: flex; flex-direction: column; overflow: hidden; background: #A39D96">
        <img src="../assets/h4/499ed6dd3b4d003a22e07fab40b4a4ef.jpg" alt="Brązowa figura Temidy z wagą" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 100% 100%">

        <SiteNavDesktop theme="p4" :sections="NAV_SECTIONS" />

        <main class="pad" style="position: relative; z-index: 2; flex: 1; width: 100%; max-width: 780px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding: 84px 72px 44px">
          <div>
            <h1 class="disp hd" style="font-size: 96px; font-weight: 300; line-height: 1.02; letter-spacing: -0.02em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
            <p style="margin-top: 30px; max-width: 450px; font-size: 18px; line-height: 1.6; color: #2B2622">Prowadzimy sprawy rodzinne, karne, cywilne i&nbsp;spadkowe osób prywatnych oraz małych firm.</p>
            <div style="margin-top: 38px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px">
              <a class="btn" href="#kontakt" style="min-height: 58px; padding: 0 30px; font-size: 16px">Umów konsultację</a>
              <a href="tel:+48786433302" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-underline-offset: 6px; text-decoration-thickness: 1px; white-space: nowrap">+48 786 433 302</a>
            </div>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px 40px; font-size: 15px; color: #2B2622">
            <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117, 05-500 Piaseczno</p>
            <p>pon.–pt. 9:00–17:00</p>
          </div>
        </main>
      </section>

      <section id="kancelaria" class="about pad" aria-labelledby="a4-h" style="padding: 128px 72px 120px">
        <h2 id="a4-h" class="disp st" style="max-width: 1000px; font-size: 56px; font-weight: 300; line-height: 1.1; letter-spacing: -0.02em">Zakres pracy i&nbsp;wynagrodzenie ustalamy na piśmie, zanim zaczniemy działać w&nbsp;sprawie.</h2>
        <div class="g12" style="margin-top: 44px; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px">
          <div class="g2" style="grid-column: 4 / span 9; max-width: 900px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px">
            <p style="font-size: 17px; line-height: 1.7; color: #4A433D">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Reprezentujemy osoby prywatne i&nbsp;małe firmy przed sądami i&nbsp;urzędami. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
            <p style="font-size: 17px; line-height: 1.7; color: #4A433D">Każdą sprawę prowadzi jeden prawnik, który pozostaje Państwa stałym kontaktem. Na zgłoszenie odpowiadamy w&nbsp;ciągu 2&nbsp;dni roboczych.</p>
          </div>
        </div>

        <figure style="margin-top: 72px">
          <img src="../assets/h4/6df9ac33301ec2fd8a42609f1f52951f.jpg" alt="Korynckie głowice kolumn" style="display: block; width: 100%; aspect-ratio: 3 / 1; object-fit: cover">
        </figure>
      </section>

      <section id="zespol" class="team pad" aria-labelledby="t4-h" style="padding: 0 72px 128px">
        <div class="team-in">
          <h2 id="t4-h" class="disp st" style="max-width: 1000px; font-size: 56px; font-weight: 300; line-height: 1.1; letter-spacing: -0.02em">Zespół Adwokatów</h2>
          <img class="team-photo" src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">

          <article class="lawyer" v-slide-in aria-labelledby="t4-jp">
            <div class="lawyer-txt">
              <h3 id="t4-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
              <p class="lawyer-role">adwokat, prowadzi kancelarię<br>Izba Adwokacka w&nbsp;Warszawie</p>
              <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński">
          </article>

          <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="t4-wq">
            <div class="lawyer-txt">
              <h3 id="t4-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader">
          </article>

          <article class="lawyer" v-slide-in aria-labelledby="t4-brk">
            <div class="lawyer-txt">
              <h3 id="t4-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon">
          </article>
          <a class="nl" href="#kontakt" style="margin-top: 72px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
        </div>
      </section>

      <section id="kontakt" class="contact pad" aria-labelledby="c4-h" style="padding: 120px 72px 128px; background: #DCD6CE">
        <div class="g12" style="display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-items: start">
          <div style="grid-column: 1 / span 4">
            <h2 id="c4-h" class="disp st" style="font-size: 56px; font-weight: 300; line-height: 1.05; letter-spacing: -0.02em">Kontakt</h2>
            <p style="margin-top: 20px; max-width: 360px; font-size: 18px; line-height: 1.6; color: #4A433D">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
            <dl style="margin-top: 40px; display: flex; flex-direction: column; gap: 22px">
              <div>
                <dt class="f-dt">Adres</dt>
                <dd class="f-dd">ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br>05-500 Piaseczno</dd>
                <dd><a class="ul" href="https://www.google.com/maps/search/?api=1&amp;query=ul.%20Ko%C5%9Bciuszki%2033%2C%2005-500%20Piaseczno" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600">Pokaż na mapie</a></dd>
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
            <p style="margin-top: 36px; max-width: 340px; font-size: 15px; line-height: 1.6; color: #4A433D">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>
          </div>

          <form @submit.prevent class="f-panel" aria-labelledby="c4-f" style="grid-column: 5 / span 8; padding: 52px 56px 56px; background: #ECE8E2">
            <h3 id="c4-f" class="disp" style="margin: 0; font-size: 34px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 12px; font-size: 17px; line-height: 1.6; color: #4A433D">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 24px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c4-name">Imię i&nbsp;nazwisko</label><input id="c4-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="c4-email">Adres e-mail</label><input id="c4-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="c4-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="c4-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="c4-tel-h"></div><p id="c4-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c4-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="c4-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c4-type">Rodzaj sprawy</label><div style="position: relative"><select id="c4-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c4-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="c4-term">Nie</label><label class="f-choice"><input type="radio" name="c4-term">Nie wiem</label></div></fieldset>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c4-desc">Krótki opis sprawy</label><textarea id="c4-desc" class="f-input" maxlength="1000" required="required" aria-describedby="c4-desc-c c4-desc-h"></textarea><p id="c4-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="c4-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c4-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="c4-party" class="f-input" type="text" aria-describedby="c4-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="c4-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 40px">
              <p style="font-size: 15px; line-height: 1.6; color: #4A433D">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
              <a class="ul" href="#" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">Pełna informacja o&nbsp;przetwarzaniu danych</a>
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
import '../assets/h4/fonts/fonts.css';
import { useIsMobile } from '../composables/useIsMobile';
import { useBodyBackground } from '../composables/useBodyBackground';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { vSlideIn } from '../directives/slideIn';

const isMobile = useIsMobile();
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['kancelaria', 'zespol', 'kontakt'];
useBodyBackground(isMobile, { desktop: '#DCD6CE', mobile: '#DCD6CE' });
</script>

<style>
/* ── Desktop (≥ breakpoint) ─────────────────────────────── */
.p4-d{margin:0;background:#DCD6CE;min-height:100vh}
.p4-d .k4{font-family:'Wix Madefor Text',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#1B1815;background:#E3DED7;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p4-d .k4 *{box-sizing:border-box}
.p4-d .k4 h1,.p4-d .k4 h2,.p4-d .k4 h3,.p4-d .k4 p,.p4-d .k4 ul,.p4-d .k4 figure{margin:0}
.p4-d .k4 ul{padding:0;list-style:none}
.p4-d .k4 a{color:inherit}
.p4-d .k4 .disp{font-family:Newsreader,Georgia,'Times New Roman',serif;font-optical-sizing:auto}
.p4-d .k4 .nl{text-decoration:none;text-underline-offset:7px;text-decoration-thickness:1px}
.p4-d .k4 .nl:hover{text-decoration:underline}
.p4-d .k4 .btn{display:inline-flex;align-items:center;background:#1B1815;color:#EAE5DE;text-decoration:none;font-weight:500}
.p4-d .k4 .btn:hover{background:#34302B}
.p4-d .k4 :focus-visible{outline:2px solid #1B1815;outline-offset:4px}
.p4-d .k4 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p4-d .k4 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p4-d .k4 fieldset{margin:0;padding:0;border:0;min-width:0}
.p4-d .k4 legend{padding:0}
.p4-d .k4 dl,.p4-d .k4 dd{margin:0}
.p4-d .k4 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p4-d .k4 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p4-d .k4 .f-opt{font-weight:400;color:#4A433D}
.p4-d .k4 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#4A433D}
.p4-d .k4 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #857D75;border-radius:0;background:#F9F7F4;color:#1B1815;font:inherit;font-size:17px;line-height:1.4}
.p4-d .k4 textarea.f-input{min-height:150px;resize:vertical}
.p4-d .k4 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p4-d .k4 .f-tel{display:flex;margin-top:8px}
.p4-d .k4 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #857D75;border-right:0;background:#E6E1DA;font-size:17px}
.p4-d .k4 .f-tel .f-input{margin-top:0}
.p4-d .k4 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p4-d .k4 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#1B1815}
.p4-d .k4 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p4-d .k4 .f-urgent{padding:14px 16px;background:#E0D9CF;font-size:16px;line-height:1.5}
.p4-d .k4 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#EFE3CB;font-size:16px;line-height:1.5}
.p4-d .k4 .f-warn svg{flex:none;margin-top:2px;color:#6E5222}
.p4-d .k4 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #857D75;font-size:14px;color:#4A433D}
.p4-d .k4 .f-dt{font-size:15px;color:#4A433D}
.p4-d .k4 .f-dd{margin-top:4px;font-size:18px;line-height:1.5}
@media (max-width:900px){.p4-d .k4 .f-grid{grid-template-columns:minmax(0,1fr)!important}.p4-d .k4 .f-panel{padding:28px 20px!important}}
@media (max-width:900px){.p4-d .k4 .hd{font-size:60px!important}.p4-d .k4 .g12,.p4-d .k4 .g2{grid-template-columns:minmax(0,1fr)!important;row-gap:28px}.p4-d .k4 .g12>*{grid-column:auto!important}.p4-d .k4 .st{font-size:34px!important}}
@media (max-width:560px){.p4-d .k4 .pad{padding-left:20px!important;padding-right:20px!important}.p4-d .k4 .hd{font-size:46px!important}}

/* Team: heading, wide group photo on a warm studio backdrop, then one row per lawyer with text and portrait on alternating sides */
.p4-d .k4 .team-in{padding-top:104px;border-top:1px solid rgba(27,24,21,0.16)}
.p4-d .k4 .team-photo{display:block;width:100%;height:auto;aspect-ratio:12/5;margin-top:56px;padding-top:2%;object-fit:contain;object-position:50% 100%;background:radial-gradient(120% 85% at 50% 22%,#E9E4DD 0%,#CCC4B9 100%)}
.p4-d .k4 .lawyer{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;align-items:center;margin-top:104px}
.p4-d .k4 .lawyer-txt{grid-column:1/span 6;grid-row:1}
.p4-d .k4 .lawyer-img{grid-column:8/span 4;grid-row:1}
.p4-d .k4 .lawyer--flip .lawyer-txt{grid-column:7/span 6}
.p4-d .k4 .lawyer--flip .lawyer-img{grid-column:2/span 4}
/* The text of a row hugs the middle column, as in the flipped rows, so its gap to the portrait does not grow on wide screens */
.p4-d .k4 .lawyer:not(.lawyer--flip) .lawyer-txt{justify-self:end}
.p4-d .k4 .lawyer-img{display:block;width:100%;height:auto;padding-top:10%;background:radial-gradient(120% 85% at 50% 22%,#E9E4DD 0%,#CCC4B9 100%)}
.p4-d .k4 .lawyer-name{font-size:40px;font-weight:400;line-height:1.12;letter-spacing:-0.01em}
.p4-d .k4 .lawyer-role{margin-top:10px;font-size:16px;line-height:1.6;color:#4A433D}
.p4-d .k4 .lawyer-bio{margin-top:24px;max-width:460px;font-size:17px;line-height:1.7;color:#4A433D}
@media (max-width:900px){.p4-d .k4 .lawyer{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;margin-top:72px}.p4-d .k4 .lawyer-txt,.p4-d .k4 .lawyer--flip .lawyer-img{grid-column:1}.p4-d .k4 .lawyer-img,.p4-d .k4 .lawyer--flip .lawyer-txt{grid-column:2}.p4-d .k4 .lawyer-name{font-size:30px}.p4-d .k4 .team-in{padding-top:72px}}

/* ── Phone (< breakpoint) ───────────────────────────────── */
.p4-m{margin:0;background:#DCD6CE;min-height:100vh}
.p4-m .k4{font-family:'Wix Madefor Text',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#1B1815;background:#E3DED7;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p4-m .k4 *{box-sizing:border-box}
.p4-m .k4 h1,.p4-m .k4 h2,.p4-m .k4 h3,.p4-m .k4 p,.p4-m .k4 ul,.p4-m .k4 figure{margin:0}
.p4-m .k4 ul{padding:0;list-style:none}
.p4-m .k4 a{color:inherit}
.p4-m .k4 .disp{font-family:Newsreader,Georgia,'Times New Roman',serif;font-optical-sizing:auto}
.p4-m .k4 .nl{text-decoration:none;text-underline-offset:6px;text-decoration-thickness:1px}
.p4-m .k4 .btn{display:flex;align-items:center;justify-content:center;background:#1B1815;color:#EAE5DE;text-decoration:none;font-weight:500}
.p4-m .k4 :focus-visible{outline:2px solid #1B1815;outline-offset:4px}
.p4-m .k4 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p4-m .k4 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p4-m .k4 fieldset{margin:0;padding:0;border:0;min-width:0}
.p4-m .k4 legend{padding:0}
.p4-m .k4 dl,.p4-m .k4 dd{margin:0}
.p4-m .k4 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p4-m .k4 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p4-m .k4 .f-opt{font-weight:400;color:#4A433D}
.p4-m .k4 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#4A433D}
.p4-m .k4 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #857D75;border-radius:0;background:#F9F7F4;color:#1B1815;font:inherit;font-size:17px;line-height:1.4}
.p4-m .k4 textarea.f-input{min-height:150px;resize:vertical}
.p4-m .k4 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p4-m .k4 .f-tel{display:flex;margin-top:8px}
.p4-m .k4 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #857D75;border-right:0;background:#E6E1DA;font-size:17px}
.p4-m .k4 .f-tel .f-input{margin-top:0}
.p4-m .k4 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p4-m .k4 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#1B1815}
.p4-m .k4 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p4-m .k4 .f-urgent{padding:14px 16px;background:#E0D9CF;font-size:16px;line-height:1.5}
.p4-m .k4 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#EFE3CB;font-size:16px;line-height:1.5}
.p4-m .k4 .f-warn svg{flex:none;margin-top:2px;color:#6E5222}
.p4-m .k4 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #857D75;font-size:14px;color:#4A433D}
.p4-m .k4 .f-dt{font-size:15px;color:#4A433D}
.p4-m .k4 .f-dd{margin-top:4px;font-size:17px;line-height:1.5}
/* Team: heading, group photo on a warm studio backdrop, then a section per lawyer: name across the top, below it text and portrait on alternating sides; each portrait runs to the screen edge on its side */
.p4-m .k4 .team-in{padding-top:56px;border-top:1px solid rgba(27,24,21,0.16)}
.p4-m .k4 .team-photo{display:block;width:calc(100% + 40px);max-width:none;height:auto;margin:28px -20px 0;padding-top:6%;background:radial-gradient(120% 85% at 50% 22%,#E9E4DD 0%,#CCC4B9 100%)}
.p4-m .k4 .lawyer{margin-top:48px}
.p4-m .k4 .lawyer-name{font-size:28px;font-weight:400;line-height:1.15}
.p4-m .k4 .lawyer-pic{display:block;height:auto;padding-top:10%;background:radial-gradient(120% 85% at 50% 22%,#E9E4DD 0%,#CCC4B9 100%)}
.p4-m .k4 .lawyer-row{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:18px;align-items:center}
.p4-m .k4 .lawyer-pic{width:calc(100% + 20px);max-width:none;margin-right:-20px}
.p4-m .k4 .lawyer--flip .lawyer-pic{order:-1;margin-right:0;margin-left:-20px}
.p4-m .k4 .lawyer-role{font-size:14px;line-height:1.45;color:#4A433D}
.p4-m .k4 .lawyer-bio{margin-top:10px;font-size:15px;line-height:1.6;color:#4A433D}
/* Room below the form for the up button (components/nav/NavUp.vue) */
.p4-m .k4 #kontakt{padding-bottom:48px}
</style>
