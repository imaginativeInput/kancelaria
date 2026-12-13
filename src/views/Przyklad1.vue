<!--
  Przykład 1 · Kolumnada
  Generated from:
    desktop: H1 + A1 + C1 · Kolumnada — desktop 1440-html/hero/H1-Kolumnada.dc.html
    phone:   H1 + A1 + C1 · Kolumnada — phone 390-html/hero/H1-Kolumnada-mobile.dc.html
  The phone layout is rendered below the breakpoint from useIsMobile(), the desktop layout above it.
-->
<template>
  <div v-if="isMobile" class="p1-m">
    <div class="k1">
    <div style="max-width: 480px; margin: 0 auto">

      <SiteNavMobile theme="p1" :sections="NAV_SECTIONS" />

      <section style="padding: 6px 20px 48px">
        <div style="position: relative; height: 340px">
          <div aria-hidden="true" style="position: absolute; inset: 0; border: 1px solid rgba(20,18,16,0.38); border-bottom: 0; border-radius: 999px 999px 0 0"></div>
          <img src="../assets/h1/f3c7f20d01074b9dd8865526f23b0666.jpg" alt="Kolumnada z korynckimi głowicami" style="position: absolute; top: 12px; left: 12px; width: calc(100% - 24px); height: calc(100% - 12px); object-fit: cover; object-position: 50% 26%; border-radius: 999px 999px 0 0">
        </div>
        <h1 class="disp" style="margin-top: 30px; font-size: 42px; font-weight: 400; line-height: 1.02; letter-spacing: -0.025em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
        <p style="margin-top: 20px; font-size: 17px; line-height: 1.6; color: #55524D">Kancelaria adwokacka w&nbsp;Piasecznie. Pomagamy osobom prywatnym i&nbsp;małym firmom. Spotkania odbywają się w&nbsp;kancelarii lub online.</p>
        <a class="btn" href="#kontakt" style="margin-top: 28px; min-height: 56px; font-size: 16px">Umów konsultację</a>
        <p style="margin-top: 14px; display: flex; justify-content: center; align-items: center; gap: 6px; font-size: 15px; color: #55524D">lub zadzwoń <a class="tel" href="tel:+48786433302" style="display: inline-flex; align-items: center; min-height: 44px; color: #141210">+48 786 433 302</a></p>
        <div style="margin-top: 24px; display: flex; flex-direction: column; gap: 4px; font-size: 15px; color: #55524D">
          <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117, 05-500 Piaseczno</p>
          <p>pon.–pt. 9:00–17:00</p>
        </div>
      </section>

      <section id="kancelaria" aria-labelledby="m1-h" style="padding: 40px 20px 72px">
        <h2 id="m1-h" class="disp" style="font-size: 32px; font-weight: 400; line-height: 1.16; letter-spacing: -0.015em">Kancelarię prowadzi adwokat Jakub Pyszyński.</h2>
        <figure style="margin-top: 32px">
          <img src="../assets/h1/76d3c8697e9f1fbbfa56d80a6151402d.jpg" alt="Gabinet z biurkiem, fotelami i biblioteką" style="display: block; width: 100%; aspect-ratio: 6 / 7; object-fit: cover">
        </figure>
        <p style="margin-top: 32px; font-size: 17px; line-height: 1.7">Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości. Od pierwszej rozmowy do zakończenia sprawy kontaktują się Państwo z&nbsp;tym samym prawnikiem. Adwokaci kancelarii należą do Izby Adwokackiej w&nbsp;Warszawie.</p>
        <p style="margin-top: 14px; font-size: 17px; line-height: 1.7; color: #55524D">Na zgłoszenie odpowiadamy w&nbsp;ciągu 2&nbsp;dni roboczych. W&nbsp;sprawach pilnych, na przykład po zatrzymaniu, prosimy dzwonić: <a class="tel" href="tel:+48786433302" style="color: #141210">+48 786 433 302</a>.</p>
        <a class="nl" href="#kontakt" style="margin-top: 22px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
      </section>

      <section id="zespol" class="team" aria-labelledby="mt1-h" style="padding: 0 20px 72px">
        <div class="team-in">
          <h2 id="mt1-h" class="disp" style="font-size: 32px; font-weight: 400; line-height: 1.16; letter-spacing: -0.015em">Zespół Adwokatów</h2>
          <img class="team-photo" src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">

          <article class="lawyer" v-slide-in aria-labelledby="mt1-jp">
            <h3 id="mt1-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat, prowadzi kancelarię</p>
                <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński">
            </div>
          </article>

          <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="mt1-wq">
            <h3 id="mt1-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
            <div class="lawyer-row">
              <div>
                <p class="lawyer-role">adwokat</p>
                <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
              </div>
              <img class="lawyer-pic" src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader">
            </div>
          </article>

          <article class="lawyer" v-slide-in aria-labelledby="mt1-brk">
            <h3 id="mt1-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko<span style="font-variation-settings: 'opsz' 11">-</span>Korzon</span></h3>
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

    </div>

      <section id="kontakt" aria-labelledby="mc1-h" style="background: #E4E2DC">
        <div style="max-width: 480px; margin: 0 auto; padding: 56px 20px 0">
          <h2 id="mc1-h" class="disp" style="font-size: 34px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Kontakt</h2>
          <p style="margin-top: 16px; font-size: 17px; line-height: 1.6; color: #55524D">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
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
          <p style="margin-top: 28px; font-size: 15px; line-height: 1.6; color: #55524D">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>

          <form @submit.prevent aria-labelledby="mc1-f" style="margin: 40px -20px 0; padding: 32px 20px 44px; background: #F6F5F2">
            <h3 id="mc1-f" class="disp" style="margin: 0; font-size: 28px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 10px; font-size: 17px; line-height: 1.6; color: #55524D">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 20px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc1-name">Imię i&nbsp;nazwisko</label><input id="mc1-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="mc1-email">Adres e-mail</label><input id="mc1-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="mc1-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="mc1-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="mc1-tel-h"></div><p id="mc1-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="mc1-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="mc1-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc1-type">Rodzaj sprawy</label><div style="position: relative"><select id="mc1-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 24px"><label class="f-choice"><input type="radio" name="mc1-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="mc1-term">Nie</label><label class="f-choice"><input type="radio" name="mc1-term">Nie wiem</label></div></fieldset>
                <div><label class="f-label" for="mc1-desc">Krótki opis sprawy</label><textarea id="mc1-desc" class="f-input" maxlength="1000" required="required" aria-describedby="mc1-desc-c mc1-desc-h"></textarea><p id="mc1-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="mc1-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div><label class="f-label" for="mc1-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="mc1-party" class="f-input" type="text" aria-describedby="mc1-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="mc1-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 32px">
              <p style="font-size: 15px; line-height: 1.6; color: #55524D">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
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
  <div v-else class="p1-d">
    <div class="k1" style="display: flex; flex-direction: column">

      <section class="hero-sec" style="min-height: 900px; display: flex; flex-direction: column">
        <SiteNavDesktop theme="p1" :sections="NAV_SECTIONS" />

        <main class="hero pad" style="flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 0.78fr); gap: 40px; padding: 0 72px">
          <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 48px; padding: 76px 0 40px">
            <div>
              <h1 class="disp hd" style="font-size: 88px; font-weight: 400; line-height: 1; letter-spacing: -0.025em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
              <p style="margin-top: 34px; max-width: 470px; font-size: 18px; line-height: 1.6; color: #55524D">Kancelaria adwokacka w&nbsp;Piasecznie. Pomagamy osobom prywatnym i&nbsp;małym firmom. Spotkania odbywają się w&nbsp;kancelarii lub online.</p>
              <div style="margin-top: 40px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px">
                <a class="btn" href="#kontakt" style="min-height: 58px; padding: 0 30px; font-size: 16px">Umów konsultację</a>
                <p style="font-size: 15px; color: #55524D">lub zadzwoń <a class="tel" href="tel:+48786433302" style="color: #141210">+48 786 433 302</a></p>
              </div>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 6px 40px; font-size: 15px; color: #55524D">
              <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117, 05-500 Piaseczno</p>
              <p>pon.–pt. 9:00–17:00</p>
            </div>
          </div>

          <div class="arch" style="position: relative">
            <div aria-hidden="true" style="position: absolute; top: 4px; right: 0; bottom: 0; left: 0; border: 1px solid rgba(20,18,16,0.38); border-bottom: 0; border-radius: 999px 999px 0 0"></div>
            <img src="../assets/h1/f3c7f20d01074b9dd8865526f23b0666.jpg" alt="Kolumnada z korynckimi głowicami" style="position: absolute; top: 20px; left: 16px; width: calc(100% - 32px); height: calc(100% - 20px); object-fit: cover; object-position: 50% 28%; border-radius: 999px 999px 0 0">
          </div>
        </main>
      </section>

      <section id="kancelaria" class="about pad" aria-labelledby="a1-h" style="padding: 128px 72px 120px">
        <h2 id="a1-h" class="disp st" style="max-width: 1020px; font-size: 50px; font-weight: 400; line-height: 1.14; letter-spacing: -0.015em">Kancelarię prowadzi adwokat Jakub Pyszyński.</h2>

        <div class="g12" style="margin-top: 72px; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-items: end">
          <figure style="grid-column: 1 / span 5">
            <img src="../assets/h1/76d3c8697e9f1fbbfa56d80a6151402d.jpg" alt="Gabinet z biurkiem, fotelami i biblioteką" style="display: block; width: 100%; aspect-ratio: 6 / 7; object-fit: cover">
          </figure>
          <div style="grid-column: 7 / span 6">
            <p style="font-size: 18px; line-height: 1.7">Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości. Od pierwszej rozmowy do zakończenia sprawy kontaktują się Państwo z&nbsp;tym samym prawnikiem. Adwokaci kancelarii należą do Izby Adwokackiej w&nbsp;Warszawie.</p>
            <p style="margin-top: 18px; font-size: 18px; line-height: 1.7; color: #55524D">Na zgłoszenie odpowiadamy w&nbsp;ciągu 2&nbsp;dni roboczych. W&nbsp;sprawach pilnych, na przykład po zatrzymaniu, prosimy dzwonić: <a class="tel" href="tel:+48786433302" style="color: #141210">+48 786 433 302</a>.</p>
            <a class="nl" href="#kontakt" style="margin-top: 28px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
          </div>
        </div>
      </section>

      <section id="zespol" class="team pad" aria-labelledby="t1-h" style="padding: 0 72px 128px">
        <div class="team-in">
          <h2 id="t1-h" class="disp st" style="font-size: 50px; font-weight: 400; line-height: 1.14; letter-spacing: -0.015em">Zespół Adwokatów</h2>
          <img class="team-photo" src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader">

          <article class="lawyer" v-slide-in aria-labelledby="t1-jp">
            <div class="lawyer-txt">
              <h3 id="t1-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
              <p class="lawyer-role">adwokat, prowadzi kancelarię</p>
              <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński">
          </article>

          <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="t1-wq">
            <div class="lawyer-txt">
              <h3 id="t1-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader">
          </article>

          <article class="lawyer" v-slide-in aria-labelledby="t1-brk">
            <div class="lawyer-txt">
              <h3 id="t1-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko<span style="font-variation-settings: 'opsz' 11">-</span>Korzon</span></h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
            </div>
            <img class="lawyer-img" src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon">
          </article>
        </div>
      </section>

      <section id="kontakt" class="contact pad" aria-labelledby="c1-h" style="padding: 120px 72px 128px; background: #E4E2DC">
        <div class="g12" style="display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-items: start">
          <div style="grid-column: 1 / span 4">
            <h2 id="c1-h" class="disp st" style="font-size: 50px; font-weight: 400; line-height: 1.1; letter-spacing: -0.015em">Kontakt</h2>
            <p style="margin-top: 20px; font-size: 18px; line-height: 1.6; color: #55524D">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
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
            <p style="margin-top: 36px; max-width: 360px; font-size: 15px; line-height: 1.6; color: #55524D">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>
          </div>

          <form @submit.prevent class="f-panel" aria-labelledby="c1-f" style="grid-column: 6 / span 7; padding: 48px; background: #F6F5F2">
            <h3 id="c1-f" class="disp" style="margin: 0; font-size: 32px; font-weight: 400; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 12px; font-size: 17px; line-height: 1.6; color: #55524D">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 24px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c1-name">Imię i&nbsp;nazwisko</label><input id="c1-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="c1-email">Adres e-mail</label><input id="c1-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="c1-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="c1-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="c1-tel-h"></div><p id="c1-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c1-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="c1-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c1-type">Rodzaj sprawy</label><div style="position: relative"><select id="c1-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c1-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="c1-term">Nie</label><label class="f-choice"><input type="radio" name="c1-term">Nie wiem</label></div></fieldset>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c1-desc">Krótki opis sprawy</label><textarea id="c1-desc" class="f-input" maxlength="1000" required="required" aria-describedby="c1-desc-c c1-desc-h"></textarea><p id="c1-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="c1-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c1-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="c1-party" class="f-input" type="text" aria-describedby="c1-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="c1-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 40px">
              <p style="font-size: 15px; line-height: 1.6; color: #55524D">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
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
import '../assets/h1/fonts/fonts.css';
import { useIsMobile } from '../composables/useIsMobile';
import { useBodyBackground } from '../composables/useBodyBackground';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { vSlideIn } from '../directives/slideIn';

const isMobile = useIsMobile();
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['kancelaria', 'zespol', 'kontakt'];
useBodyBackground(isMobile, { desktop: '#E4E2DC', mobile: '#E4E2DC' });
</script>

<style>
/* ── Desktop (≥ breakpoint) ─────────────────────────────── */
.p1-d{margin:0;background:#E4E2DC;min-height:100vh}
.p1-d .k1{font-family:'Hanken Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#141210;background:#EDECE8;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p1-d .k1 *{box-sizing:border-box}
.p1-d .k1 h1,.p1-d .k1 h2,.p1-d .k1 p,.p1-d .k1 ul,.p1-d .k1 figure{margin:0}
.p1-d .k1 ul{padding:0;list-style:none}
.p1-d .k1 a{color:inherit}
.p1-d .k1 .disp{font-family:'Bodoni Moda','Bodoni 72',Didot,Georgia,serif;font-optical-sizing:auto}
.p1-d .k1 .nl{text-decoration:none;text-underline-offset:7px;text-decoration-thickness:1px}
.p1-d .k1 .nl:hover{text-decoration:underline}
.p1-d .k1 .btn{display:inline-flex;align-items:center;background:#141210;color:#EDECE8;text-decoration:none;font-weight:500}
.p1-d .k1 .btn:hover{background:#34322F}
.p1-d .k1 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p1-d .k1 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p1-d .k1 fieldset{margin:0;padding:0;border:0;min-width:0}
.p1-d .k1 legend{padding:0}
.p1-d .k1 dl,.p1-d .k1 dd{margin:0}
.p1-d .k1 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p1-d .k1 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p1-d .k1 .f-opt{font-weight:400;color:#55524D}
.p1-d .k1 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#55524D}
.p1-d .k1 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #77726B;border-radius:0;background:#FFFFFF;color:#141210;font:inherit;font-size:17px;line-height:1.4}
.p1-d .k1 textarea.f-input{min-height:150px;resize:vertical}
.p1-d .k1 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p1-d .k1 .f-tel{display:flex;margin-top:8px}
.p1-d .k1 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #77726B;border-right:0;background:#EDEBE6;font-size:17px}
.p1-d .k1 .f-tel .f-input{margin-top:0}
.p1-d .k1 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p1-d .k1 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#141210}
.p1-d .k1 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p1-d .k1 .f-urgent{padding:14px 16px;background:#E9E5DD;font-size:16px;line-height:1.5}
.p1-d .k1 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#F3E9D3;font-size:16px;line-height:1.5}
.p1-d .k1 .f-warn svg{flex:none;margin-top:2px;color:#7A5A1E}
.p1-d .k1 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #77726B;font-size:14px;color:#55524D}
.p1-d .k1 .f-dt{font-size:15px;color:#55524D}
.p1-d .k1 .f-dd{margin-top:4px;font-size:18px;line-height:1.5}
@media (max-width:900px){.p1-d .k1 .f-grid{grid-template-columns:minmax(0,1fr)!important}.p1-d .k1 .f-panel{padding:28px 20px!important}}
.p1-d .k1 :focus-visible{outline:2px solid #141210;outline-offset:4px}
@media (max-width:900px){.p1-d .k1 .hero,.p1-d .k1 .g12{grid-template-columns:minmax(0,1fr)!important;row-gap:32px}.p1-d .k1 .g12>*{grid-column:auto!important}.p1-d .k1 .arch{order:-1;min-height:380px}.p1-d .k1 .hd{font-size:60px!important}.p1-d .k1 .st{font-size:34px!important}.p1-d .k1 .about{padding-top:80px!important;padding-bottom:80px!important}}
@media (max-width:560px){.p1-d .k1 .pad{padding-left:20px!important;padding-right:20px!important}.p1-d .k1 .hd{font-size:42px!important}}

/* Team: heading, group photo on a grey studio backdrop, then one row per lawyer with text and portrait on alternating sides */
.p1-d .k1 .team-in{padding-top:104px;border-top:1px solid rgba(20,18,16,0.16)}
.p1-d .k1 .team-photo{display:block;width:100%;height:auto;aspect-ratio:2/1;margin-top:56px;padding-top:2%;object-fit:contain;object-position:50% 100%;background:radial-gradient(120% 85% at 50% 22%,#EAE8E3 0%,#D3D0C9 100%)}
.p1-d .k1 .lawyer{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;align-items:center;margin-top:104px}
.p1-d .k1 .lawyer-txt{grid-column:1/span 6;grid-row:1}
.p1-d .k1 .lawyer-img{grid-column:8/span 4;grid-row:1}
.p1-d .k1 .lawyer--flip .lawyer-txt{grid-column:7/span 6}
.p1-d .k1 .lawyer--flip .lawyer-img{grid-column:2/span 4}
/* The text of a row hugs the middle column, as in the flipped rows, so its gap to the portrait does not grow on wide screens */
.p1-d .k1 .lawyer:not(.lawyer--flip) .lawyer-txt{justify-self:end}
.p1-d .k1 .lawyer-img{display:block;width:100%;height:auto;padding-top:10%;background:radial-gradient(120% 85% at 50% 22%,#EAE8E3 0%,#D3D0C9 100%)}
.p1-d .k1 .lawyer-name{margin:0;font-size:40px;font-weight:400;line-height:1.12;letter-spacing:-0.01em}
.p1-d .k1 .lawyer-role{margin-top:10px;font-size:16px;line-height:1.5;color:#55524D}
.p1-d .k1 .lawyer-bio{margin-top:24px;max-width:460px;font-size:18px;line-height:1.7}
@media (max-width:900px){.p1-d .k1 .lawyer{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;margin-top:72px}.p1-d .k1 .lawyer-txt,.p1-d .k1 .lawyer--flip .lawyer-img{grid-column:1}.p1-d .k1 .lawyer-img,.p1-d .k1 .lawyer--flip .lawyer-txt{grid-column:2}.p1-d .k1 .lawyer-name{font-size:30px}.p1-d .k1 .team-in{padding-top:72px}}

/* ── Phone (< breakpoint) ───────────────────────────────── */
.p1-m{margin:0;background:#E4E2DC;min-height:100vh}
.p1-m .k1{font-family:'Hanken Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#141210;background:#EDECE8;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p1-m .k1 *{box-sizing:border-box}
.p1-m .k1 h1,.p1-m .k1 h2,.p1-m .k1 p,.p1-m .k1 ul,.p1-m .k1 figure{margin:0}
.p1-m .k1 ul{padding:0;list-style:none}
.p1-m .k1 a{color:inherit}
.p1-m .k1 .disp{font-family:'Bodoni Moda','Bodoni 72',Didot,Georgia,serif;font-optical-sizing:auto}
.p1-m .k1 .nl{text-decoration:none;text-underline-offset:6px;text-decoration-thickness:1px}
.p1-m .k1 .btn{display:flex;align-items:center;justify-content:center;background:#141210;color:#EDECE8;text-decoration:none;font-weight:500}
.p1-m .k1 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p1-m .k1 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p1-m .k1 fieldset{margin:0;padding:0;border:0;min-width:0}
.p1-m .k1 legend{padding:0}
.p1-m .k1 dl,.p1-m .k1 dd{margin:0}
.p1-m .k1 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p1-m .k1 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p1-m .k1 .f-opt{font-weight:400;color:#55524D}
.p1-m .k1 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#55524D}
.p1-m .k1 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #77726B;border-radius:0;background:#FFFFFF;color:#141210;font:inherit;font-size:17px;line-height:1.4}
.p1-m .k1 textarea.f-input{min-height:150px;resize:vertical}
.p1-m .k1 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p1-m .k1 .f-tel{display:flex;margin-top:8px}
.p1-m .k1 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #77726B;border-right:0;background:#EDEBE6;font-size:17px}
.p1-m .k1 .f-tel .f-input{margin-top:0}
.p1-m .k1 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p1-m .k1 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#141210}
.p1-m .k1 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p1-m .k1 .f-urgent{padding:14px 16px;background:#E9E5DD;font-size:16px;line-height:1.5}
.p1-m .k1 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#F3E9D3;font-size:16px;line-height:1.5}
.p1-m .k1 .f-warn svg{flex:none;margin-top:2px;color:#7A5A1E}
.p1-m .k1 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #77726B;font-size:14px;color:#55524D}
.p1-m .k1 .f-dt{font-size:15px;color:#55524D}
.p1-m .k1 .f-dd{margin-top:4px;font-size:17px;line-height:1.5}
.p1-m .k1 :focus-visible{outline:2px solid #141210;outline-offset:4px}
/* Team: heading, group photo on a grey studio backdrop, then a section per lawyer: name across the top, below it text and portrait on alternating sides; each portrait runs to the screen edge on its side */
.p1-m .k1 .team-in{padding-top:56px;border-top:1px solid rgba(20,18,16,0.16)}
.p1-m .k1 .team-photo{display:block;width:calc(100% + 40px);max-width:none;height:auto;margin:28px -20px 0;padding-top:6%;background:radial-gradient(120% 85% at 50% 22%,#EAE8E3 0%,#D3D0C9 100%)}
.p1-m .k1 .lawyer{margin-top:48px}
.p1-m .k1 .lawyer-name{margin:0;font-size:26px;font-weight:400;line-height:1.15}
.p1-m .k1 .lawyer-pic{display:block;height:auto;padding-top:10%;background:radial-gradient(120% 85% at 50% 22%,#EAE8E3 0%,#D3D0C9 100%)}
.p1-m .k1 .lawyer-row{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:18px;align-items:center}
.p1-m .k1 .lawyer-pic{width:calc(100% + 20px);max-width:none;margin-right:-20px}
.p1-m .k1 .lawyer--flip .lawyer-pic{order:-1;margin-right:0;margin-left:-20px}
.p1-m .k1 .lawyer-role{font-size:14px;line-height:1.45;color:#55524D}
.p1-m .k1 .lawyer-bio{margin-top:10px;font-size:15px;line-height:1.6}
/* Room below the form for the up button (components/nav/NavUp.vue) */
.p1-m .k1 #kontakt{padding-bottom:48px}
</style>
