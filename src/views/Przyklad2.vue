<!--
  Przykład 2 · Biblioteka
  Generated from:
    desktop: H2 + A2 + C2 · Biblioteka — desktop 1440-html/hero/H2-Biblioteka.dc.html
    phone:   H2 + A2 + C2 · Biblioteka — phone 390-html/hero/H2-Biblioteka-mobile.dc.html
  The phone layout is rendered below the breakpoint from useIsMobile(), the desktop layout above it.
-->
<template>
  <div v-if="isMobile" class="p2-m">
    <div class="k2">
    <div style="max-width: 480px; margin: 0 auto">

      <section style="position: relative; min-height: 800px; display: flex; flex-direction: column; overflow: hidden; background: #0E0C0A">
        <div class="hero-bg" aria-hidden="true">
          <img src="../assets/h2/7d92b606afbf9279b119bfac511bd0c0.jpg" alt="">
        </div>
        <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(0deg, rgba(18,16,13,1) 0%, rgba(14,12,10,0.92) 50%, rgba(14,12,10,0.3) 74%, rgba(14,12,10,0.65) 100%)"></div>
        <SiteNavMobile theme="p2" :sections="NAV_SECTIONS" />
        <main style="position: relative; z-index: 2; flex: 1; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 20px 36px">
          <h1 class="disp" style="font-size: 46px; font-weight: 400; line-height: 1.02; letter-spacing: -0.02em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
          <p style="margin-top: 20px; font-size: 17px; line-height: 1.6; color: #CFC7BB">Na pierwszym spotkaniu omawiamy sytuację i&nbsp;koszt prowadzenia sprawy. Termin można ustalić telefonicznie albo przez formularz zgłoszenia.</p>
          <a class="btn-solid" href="#kontakt" style="margin-top: 28px; min-height: 56px; font-size: 16px">Umów konsultację</a>
          <a class="ul" href="tel:+48786433302" style="margin-top: 10px; align-self: center; display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-size: 16px; font-weight: 500"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.5h2.6l1.6 4.2-2 1.5a12 12 0 0 0 6 6l1.5-2 4.2 1.6v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"></path></svg><span>+48 786 433 302</span></a>
        </main>
      </section>

      <div class="visit">
        <p><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"></path><circle cx="12" cy="10" r="2.25"></circle></svg><span>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br>05-500 Piaseczno</span></p>
        <p><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5V12l3 2"></path></svg><span>pon.–pt. 9:00–17:00</span></p>
      </div>

      <section id="zespol" aria-labelledby="m2-h" style="padding: 56px 20px 72px">
        <h2 id="m2-h" class="disp" style="font-size: 32px; font-weight: 400; line-height: 1.14; letter-spacing: -0.015em">Zespół Adwokatów</h2>
        <p class="disp team-lead">Pracujemy w&nbsp;małym zespole. Od początku wiedzą Państwo, kto prowadzi sprawę.</p>
        <img class="team-photo" src="../assets/team/adwokaci.webp" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">
        <p style="margin-top: 32px; font-size: 17px; line-height: 1.7; color: #CFC7BB">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Reprezentujemy osoby prywatne i&nbsp;małe firmy przed sądami i&nbsp;urzędami, doradzamy też przed podpisaniem umowy. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
        <p style="margin-top: 14px; font-size: 17px; line-height: 1.7; color: #CFC7BB">Na zgłoszenie odpowiadamy w&nbsp;ciągu 2&nbsp;dni roboczych. Dokumenty do sprawy wymieniamy przez portal klienta. Kancelaria nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>

        <article class="lawyer" v-slide-in aria-labelledby="lw-jp">
          <h3 id="lw-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
          <div class="lawyer-row">
            <div>
              <p class="lawyer-role">adwokat, prowadzi kancelarię</p>
              <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
            </div>
            <img src="../assets/team/jakub-pyszynski.webp" alt="adw. Jakub Pyszyński">
          </div>
        </article>

        <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="lw-wq">
          <h3 id="lw-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
          <div class="lawyer-row">
            <div>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
            </div>
            <img src="../assets/team/wiktoria.webp" alt="adw. Wiktoria Qader">
          </div>
        </article>

        <article class="lawyer" v-slide-in aria-labelledby="lw-brk">
          <h3 id="lw-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
          <div class="lawyer-row">
            <div>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
            </div>
            <img src="../assets/team/beata-romaszko-korzon.webp" alt="adw. Beata Romaszko-Korzon">
          </div>
        </article>

        <a class="ul" href="#kontakt" style="margin-top: 48px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600">Kontakt i&nbsp;dojazd</a>
      </section>

    </div>

      <section id="kontakt" class="contact" aria-labelledby="mc2-h" style="background: #171410">
        <div style="max-width: 480px; margin: 0 auto; padding: 56px 20px 0">
          <h2 id="mc2-h" class="disp" style="font-size: 34px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Kontakt</h2>
          <p style="margin-top: 16px; font-size: 17px; line-height: 1.6; color: #CFC7BB">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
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
          <p style="margin-top: 28px; font-size: 15px; line-height: 1.6; color: #CFC7BB">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>

          <form @submit.prevent aria-labelledby="mc2-f" style="margin: 40px -20px 0; padding: 32px 20px 44px; background: #1F1B16">
            <h3 id="mc2-f" class="disp" style="margin: 0; font-size: 28px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 10px; font-size: 17px; line-height: 1.6; color: #CFC7BB">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 20px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc2-name">Imię i&nbsp;nazwisko</label><input id="mc2-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="mc2-email">Adres e-mail</label><input id="mc2-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="mc2-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="mc2-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="mc2-tel-h"></div><p id="mc2-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="mc2-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="mc2-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc2-type">Rodzaj sprawy</label><div style="position: relative"><select id="mc2-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 24px"><label class="f-choice"><input type="radio" name="mc2-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="mc2-term">Nie</label><label class="f-choice"><input type="radio" name="mc2-term">Nie wiem</label></div></fieldset>
                <div><label class="f-label" for="mc2-desc">Krótki opis sprawy</label><textarea id="mc2-desc" class="f-input" maxlength="1000" required="required" aria-describedby="mc2-desc-c mc2-desc-h"></textarea><p id="mc2-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="mc2-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div><label class="f-label" for="mc2-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="mc2-party" class="f-input" type="text" aria-describedby="mc2-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="mc2-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 32px">
              <p style="font-size: 15px; line-height: 1.6; color: #CFC7BB">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
              <a class="ul" href="#" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">Pełna informacja o&nbsp;przetwarzaniu danych</a>
              <label class="f-choice" style="display: flex; align-items: flex-start; margin-top: 8px; font-size: 16px; line-height: 1.5"><input type="checkbox" required="required" style="margin-top: 2px"><span>Potwierdzam zapoznanie się z&nbsp;informacją o&nbsp;przetwarzaniu danych osobowych.</span></label>
              <div class="f-captcha" style="margin-top: 22px">Miejsce na CAPTCHA</div>
              <button type="button" class="btn-solid" style="margin-top: 20px; width: 100%; min-height: 56px; border: 0; font-family: inherit; font-size: 16px; cursor: pointer">Wyślij zgłoszenie</button>
            </div>
          </form>
        </div>
      </section>

    </div>
  </div>
  <div v-else class="p2-d">
    <div class="k2" style="display: flex; flex-direction: column">

      <section class="hero-sec" style="min-height: 900px; position: relative; display: flex; flex-direction: column; overflow: hidden; background: #0E0C0A">
        <img src="../assets/h2/7d92b606afbf9279b119bfac511bd0c0.jpg" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% 45%">
        <div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(14,12,10,0.94) 0%, rgba(14,12,10,0.84) 28%, rgba(14,12,10,0.4) 56%, rgba(14,12,10,0.1) 78%), linear-gradient(0deg, rgba(18,16,13,1) 0%, rgba(14,12,10,0.88) 14%, rgba(14,12,10,0) 40%), linear-gradient(180deg, rgba(14,12,10,0.72) 0%, rgba(14,12,10,0) 22%)"></div>

        <SiteNavDesktop theme="p2" :sections="NAV_SECTIONS" />

        <main class="pad" style="position: relative; z-index: 2; flex: 1; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 72px">
          <div style="max-width: 780px; padding-bottom: 56px">
            <h1 class="disp hd" style="font-size: 104px; font-weight: 400; line-height: 1; letter-spacing: -0.02em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
            <p style="margin-top: 30px; max-width: 520px; font-size: 18px; line-height: 1.6; color: #CFC7BB">Na pierwszym spotkaniu omawiamy sytuację i&nbsp;koszt prowadzenia sprawy. Termin można ustalić telefonicznie albo przez formularz zgłoszenia.</p>
            <div style="margin-top: 38px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 30px">
              <a class="btn-solid" href="#kontakt" style="min-height: 58px; padding: 0 30px; font-size: 16px">Umów konsultację</a>
              <a class="ul" href="tel:+48786433302" style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-size: 16px; font-weight: 500"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.5h2.6l1.6 4.2-2 1.5a12 12 0 0 0 6 6l1.5-2 4.2 1.6v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"></path></svg><span>+48 786 433 302</span></a>
            </div>
          </div>
          <div class="bar" style="display: flex; justify-content: space-between; align-items: center; gap: 12px 32px; padding: 0 0 30px">
            <div style="display: flex; gap: 28px; font-size: 14px; color: #CFC7BB; white-space: nowrap">
              <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117, Piaseczno</p>
              <p>pon.–pt. 9:00–17:00</p>
            </div>
          </div>
        </main>
      </section>

      <section id="zespol" class="team" aria-labelledby="a2-h" style="background: #12100D">
        <div class="team-top">
          <div class="pad" style="padding: 128px 64px 0 72px">
            <h2 id="a2-h" class="disp st" style="font-size: 52px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Zespół Adwokatów</h2>
            <p class="disp team-lead">Pracujemy w&nbsp;małym zespole. Od początku wiedzą Państwo, kto prowadzi sprawę.</p>
            <div class="g2" style="margin-top: 44px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px">
              <p style="font-size: 17px; line-height: 1.7; color: #CFC7BB">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Reprezentujemy osoby prywatne i&nbsp;małe firmy przed sądami i&nbsp;urzędami, doradzamy też przed podpisaniem umowy. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
              <p style="font-size: 17px; line-height: 1.7; color: #CFC7BB">Na zgłoszenie odpowiadamy w&nbsp;ciągu 2&nbsp;dni roboczych. Dokumenty do sprawy wymieniamy przez portal klienta. Kancelaria nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>
            </div>
          </div>
          <img class="team-photo" src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">
        </div>
        <div class="pad" style="padding: 24px 72px 120px">
          <article class="lawyer" v-slide-in aria-labelledby="a2-jp">
            <div class="lawyer-txt">
              <h3 id="a2-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
              <p class="lawyer-role">adwokat, prowadzi kancelarię</p>
              <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński">
          </article>

          <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="a2-wq">
            <div class="lawyer-txt">
              <h3 id="a2-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader">
          </article>

          <article class="lawyer" v-slide-in aria-labelledby="a2-brk">
            <div class="lawyer-txt">
              <h3 id="a2-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon">
          </article>
          <a class="ul" href="#kontakt" style="margin-top: 64px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600">Kontakt i&nbsp;dojazd</a>
        </div>
      </section>

      <section id="kontakt" class="contact pad" aria-labelledby="c2-h" style="padding: 120px 72px 128px; background: #171410">
        <h2 id="c2-h" class="disp st" style="font-size: 52px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Kontakt</h2>
        <div class="cgrid" style="margin-top: 48px; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-items: start">
          <form @submit.prevent class="f-panel" aria-labelledby="c2-f" style="grid-column: 1 / span 7; padding: 48px; background: #1F1B16">
            <h3 id="c2-f" class="disp" style="margin: 0; font-size: 32px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 12px; font-size: 17px; line-height: 1.6; color: #CFC7BB">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 24px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c2-name">Imię i&nbsp;nazwisko</label><input id="c2-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="c2-email">Adres e-mail</label><input id="c2-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="c2-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="c2-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="c2-tel-h"></div><p id="c2-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c2-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="c2-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c2-type">Rodzaj sprawy</label><div style="position: relative"><select id="c2-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c2-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="c2-term">Nie</label><label class="f-choice"><input type="radio" name="c2-term">Nie wiem</label></div></fieldset>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c2-desc">Krótki opis sprawy</label><textarea id="c2-desc" class="f-input" maxlength="1000" required="required" aria-describedby="c2-desc-c c2-desc-h"></textarea><p id="c2-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="c2-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c2-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="c2-party" class="f-input" type="text" aria-describedby="c2-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="c2-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 40px">
              <p style="font-size: 15px; line-height: 1.6; color: #CFC7BB">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
              <a class="ul" href="#" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">Pełna informacja o&nbsp;przetwarzaniu danych</a>
              <label class="f-choice" style="display: flex; align-items: flex-start; margin-top: 8px; font-size: 16px; line-height: 1.5"><input type="checkbox" required="required" style="margin-top: 2px"><span>Potwierdzam zapoznanie się z&nbsp;informacją o&nbsp;przetwarzaniu danych osobowych.</span></label>
              <div style="margin-top: 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 20px 24px">
                <div class="f-captcha">Miejsce na CAPTCHA</div>
                <button type="button" class="btn-solid" style="min-height: 56px; padding: 0 30px; border: 0; font-family: inherit; font-size: 16px; cursor: pointer">Wyślij zgłoszenie</button>
              </div>
            </div>
          </form>

          <div style="grid-column: 9 / span 4">
            <p style="font-size: 18px; line-height: 1.6; color: #CFC7BB">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
            <dl style="margin-top: 36px; display: flex; flex-direction: column; gap: 22px">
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
            <p style="margin-top: 36px; font-size: 15px; line-height: 1.6; color: #CFC7BB">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import '../assets/h2/fonts/fonts.css';
import { useIsMobile } from '../composables/useIsMobile';
import { useBodyBackground } from '../composables/useBodyBackground';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { vSlideIn } from '../directives/slideIn';

const isMobile = useIsMobile();
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['zespol', 'kontakt'];
useBodyBackground(isMobile, { desktop: '#171410', mobile: '#171410' });
</script>

<style>
/* ── Desktop (≥ breakpoint) ─────────────────────────────── */
.p2-d{margin:0;background:#171410;min-height:100vh}
.p2-d .k2{font-family:'Albert Sans',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#F3EDE3;background:#12100D;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p2-d .k2 *{box-sizing:border-box}
.p2-d .k2 h1,.p2-d .k2 h2,.p2-d .k2 p,.p2-d .k2 ul{margin:0}
.p2-d .k2 ul{padding:0;list-style:none}
.p2-d .k2 a{color:inherit}
.p2-d .k2 .disp{font-family:'Brygada 1918',Georgia,'Times New Roman',serif}
.p2-d .k2 .nl{text-decoration:none;text-underline-offset:7px;text-decoration-thickness:1px}
.p2-d .k2 .nl:hover{text-decoration:underline}
.p2-d .k2 .ul{text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px;text-decoration-color:rgba(243,237,227,0.45)}
.p2-d .k2 .ul:hover{text-decoration-color:#F3EDE3}
.p2-d .k2 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p2-d .k2 .contact{color-scheme:dark}
.p2-d .k2 fieldset{margin:0;padding:0;border:0;min-width:0}
.p2-d .k2 legend{padding:0}
.p2-d .k2 dl,.p2-d .k2 dd{margin:0}
.p2-d .k2 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p2-d .k2 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p2-d .k2 .f-opt{font-weight:400;color:#CFC7BB}
.p2-d .k2 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#CFC7BB}
.p2-d .k2 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #8E857A;border-radius:0;background:#12100D;color:#F3EDE3;font:inherit;font-size:17px;line-height:1.4}
.p2-d .k2 textarea.f-input{min-height:150px;resize:vertical}
.p2-d .k2 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p2-d .k2 .f-tel{display:flex;margin-top:8px}
.p2-d .k2 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #8E857A;border-right:0;background:#26221C;font-size:17px}
.p2-d .k2 .f-tel .f-input{margin-top:0}
.p2-d .k2 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p2-d .k2 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#F3EDE3}
.p2-d .k2 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p2-d .k2 .f-urgent{padding:14px 16px;background:#2B251D;font-size:16px;line-height:1.5}
.p2-d .k2 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#2E2618;font-size:16px;line-height:1.5}
.p2-d .k2 .f-warn svg{flex:none;margin-top:2px;color:#B8986A}
.p2-d .k2 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #8E857A;font-size:14px;color:#CFC7BB}
.p2-d .k2 .f-dt{font-size:15px;color:#CFC7BB}
.p2-d .k2 .f-dd{margin-top:4px;font-size:18px;line-height:1.5}
@media (max-width:900px){.p2-d .k2 .f-grid,.p2-d .k2 .cgrid{grid-template-columns:minmax(0,1fr)!important}.p2-d .k2 .cgrid>*{grid-column:auto!important}.p2-d .k2 .f-panel{padding:28px 20px!important}}
.p2-d .k2 .btn-solid{display:inline-flex;align-items:center;background:#F3EDE3;color:#14110E;text-decoration:none;font-weight:600}
.p2-d .k2 .btn-solid:hover{background:#FFFFFF}
.p2-d .k2 :focus-visible{outline:2px solid #F3EDE3;outline-offset:4px}
@media (max-width:900px){.p2-d .k2 .hd{font-size:64px!important}.p2-d .k2 .bar{flex-direction:column;align-items:flex-start!important}.p2-d .k2 .about,.p2-d .k2 .g2{grid-template-columns:minmax(0,1fr)!important}.p2-d .k2 .a2img{min-height:420px!important;order:-1}.p2-d .k2 .st{font-size:34px!important}}
@media (max-width:560px){.p2-d .k2 .pad{padding-left:20px!important;padding-right:20px!important}.p2-d .k2 .hd{font-size:46px!important}}

/* Team: heading, lead and intro on the left, group photo on the right; then one row per lawyer with text and portrait on alternating sides */
.p2-d .k2 .team-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,0.9fr);align-items:end}
.p2-d .k2 .team-lead{margin-top:20px;max-width:620px;font-size:26px;line-height:1.35;color:#CFC7BB}
.p2-d .k2 .team-photo{display:block;width:100%;height:auto;padding:96px 72px 0 0;-webkit-mask-image:linear-gradient(to bottom,#000 86%,transparent 100%);mask-image:linear-gradient(to bottom,#000 86%,transparent 100%)}
.p2-d .k2 .lawyer{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;align-items:center;margin-top:72px}
.p2-d .k2 .lawyer-txt{grid-column:1/span 6;grid-row:1}
.p2-d .k2 .lawyer-img{grid-column:8/span 4;grid-row:1}
.p2-d .k2 .lawyer--flip .lawyer-txt{grid-column:7/span 6}
.p2-d .k2 .lawyer--flip .lawyer-img{grid-column:2/span 4}
/* The text of a row hugs the middle column, as in the flipped rows, so its gap to the portrait does not grow on wide screens */
.p2-d .k2 .lawyer:not(.lawyer--flip) .lawyer-txt{justify-self:end}
.p2-d .k2 .lawyer{padding-top:72px;border-top:1px solid rgba(243,237,227,0.12)}
.p2-d .k2 .lawyer-img{display:block;width:100%;height:auto;-webkit-mask-image:linear-gradient(to bottom,#000 86%,transparent 100%);mask-image:linear-gradient(to bottom,#000 86%,transparent 100%)}
.p2-d .k2 .lawyer-name{margin:0;font-size:40px;font-weight:400;line-height:1.12}
.p2-d .k2 .lawyer-role{margin-top:10px;font-size:15px;line-height:1.5;color:#CFC7BB}
.p2-d .k2 .lawyer-bio{margin-top:22px;max-width:460px;font-size:18px;line-height:1.7;color:#CFC7BB}
@media (max-width:900px){.p2-d .k2 .lawyer{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;margin-top:72px}.p2-d .k2 .lawyer-txt,.p2-d .k2 .lawyer--flip .lawyer-img{grid-column:1}.p2-d .k2 .lawyer-img,.p2-d .k2 .lawyer--flip .lawyer-txt{grid-column:2}.p2-d .k2 .lawyer-name{font-size:30px}.p2-d .k2 .team-top{grid-template-columns:minmax(0,1fr)}.p2-d .k2 .team-photo{padding:48px 72px 0}}

/* ── Phone (< breakpoint) ───────────────────────────────── */
.p2-m{margin:0;background:#171410;min-height:100vh}
.p2-m .k2{font-family:'Albert Sans',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#F3EDE3;background:#12100D;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p2-m .k2 *{box-sizing:border-box}
.p2-m .k2 h1,.p2-m .k2 h2,.p2-m .k2 p,.p2-m .k2 ul{margin:0}
.p2-m .k2 ul{padding:0;list-style:none}
.p2-m .k2 a{color:inherit}
.p2-m .k2 .disp{font-family:'Brygada 1918',Georgia,'Times New Roman',serif}
.p2-m .k2 .ul{text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px;text-decoration-color:rgba(243,237,227,0.45)}
.p2-m .k2 .btn-solid{display:flex;align-items:center;justify-content:center;background:#F3EDE3;color:#14110E;text-decoration:none;font-weight:600}
.p2-m .k2 :focus-visible{outline:2px solid #F3EDE3;outline-offset:4px}
.p2-m .k2 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p2-m .k2 .contact{color-scheme:dark}
.p2-m .k2 fieldset{margin:0;padding:0;border:0;min-width:0}
.p2-m .k2 legend{padding:0}
.p2-m .k2 dl,.p2-m .k2 dd{margin:0}
.p2-m .k2 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p2-m .k2 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p2-m .k2 .f-opt{font-weight:400;color:#CFC7BB}
.p2-m .k2 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#CFC7BB}
.p2-m .k2 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #8E857A;border-radius:0;background:#12100D;color:#F3EDE3;font:inherit;font-size:17px;line-height:1.4}
.p2-m .k2 textarea.f-input{min-height:150px;resize:vertical}
.p2-m .k2 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p2-m .k2 .f-tel{display:flex;margin-top:8px}
.p2-m .k2 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #8E857A;border-right:0;background:#26221C;font-size:17px}
.p2-m .k2 .f-tel .f-input{margin-top:0}
.p2-m .k2 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p2-m .k2 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#F3EDE3}
.p2-m .k2 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p2-m .k2 .f-urgent{padding:14px 16px;background:#2B251D;font-size:16px;line-height:1.5}
.p2-m .k2 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#2E2618;font-size:16px;line-height:1.5}
.p2-m .k2 .f-warn svg{flex:none;margin-top:2px;color:#B8986A}
.p2-m .k2 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #8E857A;font-size:14px;color:#CFC7BB}
.p2-m .k2 .f-dt{font-size:15px;color:#CFC7BB}
.p2-m .k2 .f-dd{margin-top:4px;font-size:17px;line-height:1.5}
/* Hero: stationary image. Wrapper is the clipping window (same box as the hero section);
   the image inside is position:fixed, so it stays put while the page scrolls over it.
   clip/clip-path clip fixed descendants, unlike overflow:hidden. Works on iOS, unlike background-attachment:fixed. */
.p2-m .k2 .hero-bg{position:absolute;inset:0;clip:rect(0,auto,auto,0);clip-path:inset(0)}
.p2-m .k2 .hero-bg img{position:fixed;top:0;left:0;right:0;margin:0 auto;display:block;width:100%;max-width:480px;height:100vh;height:100lvh;object-fit:cover;object-position:46% 50%;pointer-events:none}
/* Specializations: lighter band that slides over the hero, hairline rows, serif names, arrow on the right */
.p2-m .k2 .visit{display:flex;flex-direction:column;gap:12px;padding:28px 20px 32px;background:#171410;border-top:1px solid rgba(243,237,227,0.1);font-size:15px;line-height:1.4;color:#CFC7BB}
.p2-m .k2 .visit p{display:flex;align-items:flex-start;gap:12px}
.p2-m .k2 .visit svg{flex:none;margin-top:1.5px;color:#B8986A}
/* Team: group photo, then a section per lawyer: name across the top, below it text and photo on alternating sides; each photo runs to the screen edge on its side */
.p2-m .k2 .team-lead{margin-top:14px;font-size:21px;line-height:1.35;color:#CFC7BB}
.p2-m .k2 .team-photo{display:block;width:calc(100% + 40px);max-width:none;height:auto;margin:32px -20px 0;-webkit-mask-image:linear-gradient(to bottom,#000 88%,transparent 100%);mask-image:linear-gradient(to bottom,#000 88%,transparent 100%)}
.p2-m .k2 .lawyer{margin-top:48px;padding-top:28px;border-top:1px solid rgba(243,237,227,0.12)}
.p2-m .k2 .lawyer-name{margin:0;font-size:24px;font-weight:400;line-height:1.15}
.p2-m .k2 .lawyer-row{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:18px;align-items:center}
.p2-m .k2 .lawyer-row img{display:block;width:calc(100% + 20px);max-width:none;height:auto;margin-right:-20px;-webkit-mask-image:linear-gradient(to bottom,#000 88%,transparent 100%);mask-image:linear-gradient(to bottom,#000 88%,transparent 100%)}
.p2-m .k2 .lawyer--flip .lawyer-row img{order:-1;margin-right:0;margin-left:-20px}
.p2-m .k2 .lawyer-role{font-size:14px;line-height:1.45;color:#CFC7BB}
.p2-m .k2 .lawyer-bio{margin-top:10px;font-size:15px;line-height:1.6;color:#CFC7BB}
/* Room below the form for the up button (components/nav/NavUp.vue) */
.p2-m .k2 #kontakt{padding-bottom:48px}
</style>
