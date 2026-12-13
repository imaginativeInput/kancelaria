<!--
  Przykład 5 · Sygnet
  Generated from:
    desktop: H5 + A5 + C5 · Sygnet — desktop 1440-html/hero/H5-Sygnet.dc.html
    phone:   H5 + A5 + C5 · Sygnet — phone 390-html/hero/H5-Sygnet-mobile.dc.html
  The phone layout is rendered below the breakpoint from useIsMobile(), the desktop layout above it.
-->
<template>
  <div v-if="isMobile" class="p5-m">
    <div class="k5">

      <section class="hero-sec" style="background: #0D1826; color: #F2F0EB; overflow: hidden">
        <div style="max-width: 480px; margin: 0 auto">
          <SiteNavMobile theme="p5" :sections="NAV_SECTIONS" />

          <div style="padding: 44px 20px 0">
            <h1 class="disp" style="font-size: 46px; font-weight: 300; line-height: 1.06; letter-spacing: -0.02em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
            <p style="margin-top: 20px; font-size: 17px; line-height: 1.6; color: #AEB6C0">Prowadzimy sprawy rodzinne, karne, cywilne i&nbsp;spadkowe. Z&nbsp;prawnikiem prowadzącym kontaktują się Państwo telefonicznie albo przez portal klienta.</p>
            <a class="btn-solid" href="#kontakt" style="margin-top: 28px; min-height: 56px; font-size: 16px">Umów konsultację</a>
            <a href="tel:+48786433302" style="margin-top: 10px; display: flex; justify-content: center; align-items: center; min-height: 44px; font-size: 16px; font-weight: 500; text-underline-offset: 6px; text-decoration-thickness: 1px">+48 786 433 302</a>
            <div style="margin-top: 32px; position: relative; padding: 10px">
              <div aria-hidden="true" style="position: absolute; inset: 0; border: 1px solid rgba(180,147,95,0.7)"></div>
              <img src="../assets/h5/a4ecdd02312c80178dd7530f613a0f41.jpg" alt="Kolumnada z korynckimi głowicami i latarnią" style="display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 40%">
            </div>
          </div>

          <div class="wmbox" style="padding: 36px 20px 30px">
            <p class="disp wm" aria-hidden="true" style="font-weight: 300; line-height: 1.04; letter-spacing: -0.03em; text-align: center">Jakub<br>Pyszyński</p>
          </div>
        </div>
      </section>

      <section id="kancelaria" class="about" aria-labelledby="m5-h">
        <div style="max-width: 480px; margin: 0 auto; padding: 64px 20px 72px">
          <h2 id="m5-h" class="disp" style="text-align: center; font-size: 30px; font-weight: 300; line-height: 1.18; letter-spacing: -0.015em">Wszystko, o&nbsp;czym dowiemy się w&nbsp;związku ze sprawą, objęte jest tajemnicą zawodową.</h2>
          <div style="margin-top: 40px; position: relative; padding: 10px">
            <div aria-hidden="true" style="position: absolute; inset: 0; border: 1px solid rgba(125,95,46,0.6)"></div>
            <img src="../assets/h5/81d66da45fb58a1c905a9d6448fcb0df.jpg" alt="Biblioteka kancelarii w chłodnym, granatowym tonie" style="display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover">
          </div>
          <p style="margin-top: 36px; font-size: 17px; line-height: 1.7">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Reprezentujemy osoby prywatne i&nbsp;małe firmy przed sądami i&nbsp;urzędami. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
          <p style="margin-top: 14px; font-size: 17px; line-height: 1.7; color: #4A5566">Dokumenty do sprawy przyjmujemy przez portal klienta. Logowanie odbywa się jednorazowym kodem wysyłanym e-mailem, bez hasła.</p>
          <a class="nl" href="#kontakt" style="margin-top: 22px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
        </div>
      </section>

      <section id="zespol" class="team" aria-labelledby="mt5-h">
        <div style="max-width: 480px; margin: 0 auto; padding: 0 20px 72px">
          <div class="team-in">
            <h2 id="mt5-h" class="disp" style="text-align: center; font-size: 30px; font-weight: 300; line-height: 1.18; letter-spacing: -0.015em">Zespół Adwokatów</h2>
            <div class="frame team-frame"><img src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader"></div>

            <article class="lawyer" v-slide-in aria-labelledby="mt5-jp">
              <h3 id="mt5-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
              <div class="lawyer-row">
                <div>
                  <p class="lawyer-role">adwokat, prowadzi kancelarię, Izba Adwokacka w&nbsp;Warszawie</p>
                  <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
                </div>
                <div class="lawyer-pic frame"><img src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński"></div>
              </div>
            </article>

            <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="mt5-wq">
              <h3 id="mt5-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
              <div class="lawyer-row">
                <div>
                  <p class="lawyer-role">adwokat</p>
                  <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
                </div>
                <div class="lawyer-pic frame"><img src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader"></div>
              </div>
            </article>

            <article class="lawyer" v-slide-in aria-labelledby="mt5-brk">
              <h3 id="mt5-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
              <div class="lawyer-row">
                <div>
                  <p class="lawyer-role">adwokat</p>
                  <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
                </div>
                <div class="lawyer-pic frame"><img src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon"></div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="mc5-h" style="background: #0D1826; color: #F2F0EB">
        <div style="max-width: 480px; margin: 0 auto; padding: 56px 20px 0">
          <h2 id="mc5-h" class="disp" style="font-size: 34px; font-weight: 300; line-height: 1.1; letter-spacing: -0.015em">Kontakt</h2>
          <p style="margin-top: 16px; font-size: 17px; line-height: 1.6; color: #AEB6C0">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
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
          <p style="margin-top: 28px; font-size: 15px; line-height: 1.6; color: #AEB6C0">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>

          <form @submit.prevent aria-labelledby="mc5-f" style="margin: 40px -20px 0; padding: 32px 20px 44px; background: #132036">
            <h3 id="mc5-f" class="disp" style="margin: 0; font-size: 28px; font-weight: 300; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 10px; font-size: 17px; line-height: 1.6; color: #AEB6C0">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 20px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc5-name">Imię i&nbsp;nazwisko</label><input id="mc5-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="mc5-email">Adres e-mail</label><input id="mc5-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="mc5-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="mc5-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="mc5-tel-h"></div><p id="mc5-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="mc5-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="mc5-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 32px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 18px">
                <div><label class="f-label" for="mc5-type">Rodzaj sprawy</label><div style="position: relative"><select id="mc5-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 24px"><label class="f-choice"><input type="radio" name="mc5-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="mc5-term">Nie</label><label class="f-choice"><input type="radio" name="mc5-term">Nie wiem</label></div></fieldset>
                <div><label class="f-label" for="mc5-desc">Krótki opis sprawy</label><textarea id="mc5-desc" class="f-input" maxlength="1000" required="required" aria-describedby="mc5-desc-c mc5-desc-h"></textarea><p id="mc5-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="mc5-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div><label class="f-label" for="mc5-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="mc5-party" class="f-input" type="text" aria-describedby="mc5-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="mc5-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 32px">
              <p style="font-size: 15px; line-height: 1.6; color: #AEB6C0">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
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
  <div v-else class="p5-d">
    <div class="k5" style="display: flex; flex-direction: column">

      <section class="hero-sec" style="min-height: 900px; display: flex; flex-direction: column; background: #0D1826; color: #F2F0EB; overflow: hidden">
        <SiteNavDesktop theme="p5" :sections="NAV_SECTIONS" />

        <main class="g12 pad" style="flex: 1; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-content: center; align-items: center; padding: 48px 72px">
          <div style="grid-column: 1 / span 5">
            <h1 class="disp hd" style="font-size: 70px; font-weight: 300; line-height: 1.06; letter-spacing: -0.02em">Kancelaria<br>Adwokacka<br>Piaseczno</h1>
            <p style="margin-top: 28px; max-width: 450px; font-size: 18px; line-height: 1.6; color: #AEB6C0">Prowadzimy sprawy rodzinne, karne, cywilne i&nbsp;spadkowe. Z&nbsp;prawnikiem prowadzącym kontaktują się Państwo telefonicznie albo przez portal klienta.</p>
            <div style="margin-top: 36px; display: flex; flex-wrap: wrap; align-items: center; gap: 14px 26px">
              <a class="btn-solid" href="#kontakt" style="min-height: 56px; padding: 0 28px; font-size: 16px">Umów konsultację</a>
              <a href="tel:+48786433302" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 500; text-underline-offset: 6px; text-decoration-thickness: 1px; white-space: nowrap">+48 786 433 302</a>
            </div>
          </div>
          <div style="grid-column: 7 / span 6; position: relative; padding: 14px">
            <div aria-hidden="true" style="position: absolute; inset: 0; border: 1px solid rgba(180,147,95,0.7)"></div>
            <img src="../assets/h5/a4ecdd02312c80178dd7530f613a0f41.jpg" alt="Kolumnada z korynckimi głowicami i latarnią" style="display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; object-position: 50% 40%">
          </div>
        </main>

        <div class="pad wmbox" style="padding: 8px 72px 36px">
          <p class="disp wm" aria-hidden="true" style="font-weight: 300; line-height: 1; letter-spacing: -0.03em; white-space: nowrap; text-align: center">Jakub Pyszyński</p>
        </div>
      </section>

      <section id="kancelaria" class="about pad" aria-labelledby="a5-h" style="padding: 128px 72px 120px">
        <h2 id="a5-h" class="disp st" style="margin: 0 auto; max-width: 980px; text-align: center; font-size: 48px; font-weight: 300; line-height: 1.16; letter-spacing: -0.015em">Wszystko, o&nbsp;czym dowiemy się w&nbsp;związku ze sprawą, objęte jest tajemnicą zawodową.</h2>

        <div class="g12" style="margin-top: 88px; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-items: center">
          <div style="grid-column: 1 / span 5; position: relative; padding: 14px">
            <div aria-hidden="true" style="position: absolute; inset: 0; border: 1px solid rgba(125,95,46,0.6)"></div>
            <img src="../assets/h5/81d66da45fb58a1c905a9d6448fcb0df.jpg" alt="Biblioteka kancelarii w chłodnym, granatowym tonie" style="display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover">
          </div>
          <div style="grid-column: 7 / span 6">
            <p style="font-size: 18px; line-height: 1.7">Kancelarią adwokacką w&nbsp;Piasecznie kieruje adw.&nbsp;Jakub Pyszyński. Reprezentujemy osoby prywatne i&nbsp;małe firmy przed sądami i&nbsp;urzędami. Zajmujemy się prawem rodzinnym, karnym, cywilnym i&nbsp;spadkowym oraz sprawami dotyczącymi nieruchomości.</p>
            <p style="margin-top: 16px; font-size: 18px; line-height: 1.7; color: #4A5566">Dokumenty do sprawy przyjmujemy przez portal klienta. Logowanie odbywa się jednorazowym kodem wysyłanym e-mailem, bez hasła.</p>
            <a class="nl" href="#kontakt" style="margin-top: 28px; display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 600; text-decoration: underline">Kontakt i&nbsp;dojazd</a>
          </div>
        </div>
      </section>

      <section id="zespol" class="team pad" aria-labelledby="t5-h" style="padding: 0 72px 128px">
        <div class="team-in">
          <h2 id="t5-h" class="disp st" style="margin: 0 auto; max-width: 980px; text-align: center; font-size: 48px; font-weight: 300; line-height: 1.16; letter-spacing: -0.015em">Zespół Adwokatów</h2>
          <div class="frame team-frame"><img src="../assets/team/adwokaci.webp" width="2048" height="1365" loading="lazy" decoding="async" alt="Od lewej: adw. Jakub Pyszyński, adw. Beata Romaszko-Korzon i adw. Wiktoria Qader"></div>

          <article class="lawyer" v-slide-in aria-labelledby="t5-jp">
            <div class="lawyer-txt">
              <h3 id="t5-jp" class="disp lawyer-name">adw.&nbsp;Jakub Pyszyński</h3>
              <p class="lawyer-role">adwokat, prowadzi kancelarię, Izba Adwokacka w&nbsp;Warszawie</p>
              <p class="lawyer-bio">Osobiście prowadzi sprawy przed sądami i&nbsp;urzędami. Na pierwszym spotkaniu omawia sytuację, możliwe rozwiązania i&nbsp;koszt.</p>
            </div>
            <div class="lawyer-img frame"><img src="../assets/team/jakub-pyszynski.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Jakub Pyszyński"></div>
          </article>

          <article class="lawyer lawyer--flip" v-slide-in aria-labelledby="t5-wq">
            <div class="lawyer-txt">
              <h3 id="t5-wq" class="disp lawyer-name">adw.&nbsp;Wiktoria Qader</h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Reprezentuje osoby prywatne i&nbsp;małe firmy. Przygotowuje pisma i&nbsp;umowy, a&nbsp;przed podpisaniem dokumentu wyjaśnia, co z&nbsp;niego wynika.</p>
            </div>
            <div class="lawyer-img frame"><img src="../assets/team/wiktoria.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Wiktoria Qader"></div>
          </article>

          <article class="lawyer" v-slide-in aria-labelledby="t5-brk">
            <div class="lawyer-txt">
              <h3 id="t5-brk" class="disp lawyer-name">adw.&nbsp;Beata <span style="white-space: nowrap">Romaszko-Korzon</span></h3>
              <p class="lawyer-role">adwokat</p>
              <p class="lawyer-bio">Prowadzi sprawę od pierwszej rozmowy do zakończenia postępowania i&nbsp;na bieżąco informuje o&nbsp;kolejnych krokach.</p>
            </div>
            <div class="lawyer-img frame"><img src="../assets/team/beata-romaszko-korzon.webp" width="1000" height="1400" loading="lazy" decoding="async" alt="adw. Beata Romaszko-Korzon"></div>
          </article>
        </div>
      </section>

      <section id="kontakt" class="contact pad" aria-labelledby="c5-h" style="padding: 120px 72px 128px; background: #0D1826; color: #F2F0EB">
        <div class="g12" style="display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; align-items: start">
          <div style="grid-column: 1 / span 4">
            <h2 id="c5-h" class="disp st" style="font-size: 48px; font-weight: 300; line-height: 1.1; letter-spacing: -0.015em">Kontakt</h2>
            <p style="margin-top: 20px; max-width: 360px; font-size: 18px; line-height: 1.6; color: #AEB6C0">Wizyty w&nbsp;kancelarii prosimy umawiać telefonicznie lub przez formularz.</p>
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
            <p style="margin-top: 36px; max-width: 340px; font-size: 15px; line-height: 1.6; color: #AEB6C0">Kancelaria nigdy nie prosi o&nbsp;podanie kodu przez telefon i&nbsp;nie wysyła dokumentów w&nbsp;załącznikach e-mail.</p>
          </div>

          <form @submit.prevent class="f-panel" aria-labelledby="c5-f" style="grid-column: 6 / span 7; padding: 48px; background: #132036">
            <h3 id="c5-f" class="disp" style="margin: 0; font-size: 32px; font-weight: 300; line-height: 1.15">Zgłoszenie sprawy</h3>
            <p style="margin-top: 12px; font-size: 17px; line-height: 1.6; color: #AEB6C0">Prosimy o&nbsp;podanie podstawowych informacji. Skontaktujemy się, aby umówić konsultację.</p>
            <p class="f-urgent" style="margin-top: 24px">Sprawa pilna (np. zatrzymanie)? Prosimy dzwonić: <a class="tel" href="tel:+48786433302">+48 786 433 302</a></p>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Dane kontaktowe</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c5-name">Imię i&nbsp;nazwisko</label><input id="c5-name" class="f-input" type="text" autocomplete="name" required="required"></div>
                <div><label class="f-label" for="c5-email">Adres e-mail</label><input id="c5-email" class="f-input" type="email" autocomplete="email" required="required"></div>
                <div><label class="f-label" for="c5-tel">Telefon</label><div class="f-tel"><span aria-hidden="true">+48</span><input id="c5-tel" class="f-input" type="tel" autocomplete="tel-national" aria-describedby="c5-tel-h"></div><p id="c5-tel-h" class="f-help">Wymagany przy kontakcie telefonicznym.</p></div>
                <fieldset><legend class="f-label">Preferowany sposób kontaktu</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c5-pref" required="required">Telefon</label><label class="f-choice"><input type="radio" name="c5-pref">E-mail</label></div></fieldset>
              </div>
            </fieldset>

            <fieldset style="margin-top: 40px">
              <legend class="f-legend">Informacje o&nbsp;sprawie</legend>
              <div class="f-grid" style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px">
                <div><label class="f-label" for="c5-type">Rodzaj sprawy</label><div style="position: relative"><select id="c5-type" class="f-input f-select" required="required"><option value="">Wybierz rodzaj sprawy</option><option>Sprawy cywilne</option><option>Sprawy karne</option><option>Sprawy rodzinne</option><option>Spadki i&nbsp;nieruchomości</option><option>Inne</option></select><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; right: 16px; bottom: 18px; pointer-events: none"><path d="m6 9 6 6 6-6"></path></svg></div></div>
                <fieldset><legend class="f-label">Czy w&nbsp;sprawie wyznaczono już termin (np. rozprawy)?</legend><div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0 28px"><label class="f-choice"><input type="radio" name="c5-term" required="required">Tak</label><label class="f-choice"><input type="radio" name="c5-term">Nie</label><label class="f-choice"><input type="radio" name="c5-term">Nie wiem</label></div></fieldset>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c5-desc">Krótki opis sprawy</label><textarea id="c5-desc" class="f-input" maxlength="1000" required="required" aria-describedby="c5-desc-c c5-desc-h"></textarea><p id="c5-desc-c" class="f-help" style="text-align: right">0 / 1000 znaków</p><p id="c5-desc-h" class="f-warn"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><path d="M12 16.5h.01"></path></svg><span>Prosimy nie podawać szczegółów dotyczących zdrowia ani innych danych wrażliwych i&nbsp;nie przesyłać dokumentów. Poprosimy o&nbsp;nie po wstępnej weryfikacji.</span></p></div>
                <div style="grid-column: 1 / -1"><label class="f-label" for="c5-party">Inne osoby lub firmy w&nbsp;sprawie <span class="f-opt">(opcjonalnie)</span></label><input id="c5-party" class="f-input" type="text" aria-describedby="c5-party-h"><button type="button" class="f-add">+ Dodaj kolejną osobę lub firmę</button><p id="c5-party-h" class="f-help">Np. druga strona, współspadkobiercy. Te dane są potrzebne, aby sprawdzić, czy kancelaria może prowadzić sprawę.</p></div>
              </div>
            </fieldset>

            <div style="margin-top: 40px">
              <p style="font-size: 15px; line-height: 1.6; color: #AEB6C0">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane wykorzystamy wyłącznie do obsługi zgłoszenia.</p>
              <a class="ul" href="#" style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">Pełna informacja o&nbsp;przetwarzaniu danych</a>
              <label class="f-choice" style="display: flex; align-items: flex-start; margin-top: 8px; font-size: 16px; line-height: 1.5"><input type="checkbox" required="required" style="margin-top: 2px"><span>Potwierdzam zapoznanie się z&nbsp;informacją o&nbsp;przetwarzaniu danych osobowych.</span></label>
              <div style="margin-top: 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 20px 24px">
                <div class="f-captcha">Miejsce na CAPTCHA</div>
                <button type="button" class="btn-solid" style="min-height: 56px; padding: 0 30px; border: 0; font-family: inherit; font-size: 16px; cursor: pointer">Wyślij zgłoszenie</button>
              </div>
            </div>
          </form>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import '../assets/h5/fonts/fonts.css';
import { useIsMobile } from '../composables/useIsMobile';
import { useBodyBackground } from '../composables/useBodyBackground';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { vSlideIn } from '../directives/slideIn';

const isMobile = useIsMobile();
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['kancelaria', 'zespol', 'kontakt'];
useBodyBackground(isMobile, { desktop: '#0D1826', mobile: '#0D1826' });
</script>

<style>
/* ── Desktop (≥ breakpoint) ─────────────────────────────── */
.p5-d{margin:0;background:#0D1826;min-height:100vh}
.p5-d .k5{font-family:'Host Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#0D1826;background:#F2F0EB;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p5-d .k5 *{box-sizing:border-box}
.p5-d .k5 h1,.p5-d .k5 h2,.p5-d .k5 p,.p5-d .k5 ul{margin:0}
.p5-d .k5 ul{padding:0;list-style:none}
.p5-d .k5 a{color:inherit}
.p5-d .k5 .disp{font-family:'Noto Serif Display',Didot,Georgia,serif}
.p5-d .k5 .nl{text-decoration:none;text-underline-offset:7px;text-decoration-thickness:1px}
.p5-d .k5 .nl:hover{text-decoration:underline}
.p5-d .k5 .btn-solid{display:inline-flex;align-items:center;background:#F2F0EB;color:#0D1826;text-decoration:none;font-weight:600}
.p5-d .k5 .btn-solid:hover{background:#FFFFFF}
.p5-d .k5 .wmbox{container-type:inline-size}
.p5-d .k5 .wm{font-size:168px;font-size:13cqw}
.p5-d .k5 .hero-sec :focus-visible{outline:2px solid #F2F0EB;outline-offset:4px}
.p5-d .k5 .about :focus-visible{outline:2px solid #0D1826;outline-offset:4px}
.p5-d .k5 .contact{color-scheme:dark}
.p5-d .k5 .contact :focus-visible{outline:2px solid #F2F0EB;outline-offset:4px}
.p5-d .k5 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p5-d .k5 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p5-d .k5 fieldset{margin:0;padding:0;border:0;min-width:0}
.p5-d .k5 legend{padding:0}
.p5-d .k5 dl,.p5-d .k5 dd{margin:0}
.p5-d .k5 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p5-d .k5 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p5-d .k5 .f-opt{font-weight:400;color:#AEB6C0}
.p5-d .k5 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#AEB6C0}
.p5-d .k5 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #7C889A;border-radius:0;background:#0D1826;color:#F2F0EB;font:inherit;font-size:17px;line-height:1.4}
.p5-d .k5 textarea.f-input{min-height:150px;resize:vertical}
.p5-d .k5 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p5-d .k5 .f-tel{display:flex;margin-top:8px}
.p5-d .k5 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #7C889A;border-right:0;background:#18263D;font-size:17px}
.p5-d .k5 .f-tel .f-input{margin-top:0}
.p5-d .k5 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p5-d .k5 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#F2F0EB}
.p5-d .k5 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p5-d .k5 .f-urgent{padding:14px 16px;background:#1B2A44;font-size:16px;line-height:1.5}
.p5-d .k5 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#2D323D;font-size:16px;line-height:1.5}
.p5-d .k5 .f-warn svg{flex:none;margin-top:2px;color:#D6BF94}
.p5-d .k5 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #7C889A;font-size:14px;color:#AEB6C0}
.p5-d .k5 .f-dt{font-size:15px;color:#AEB6C0}
.p5-d .k5 .f-dd{margin-top:4px;font-size:18px;line-height:1.5}
@media (max-width:900px){.p5-d .k5 .f-grid{grid-template-columns:minmax(0,1fr)!important}.p5-d .k5 .f-panel{padding:28px 20px!important}}
@media (max-width:900px){.p5-d .k5 .g12{grid-template-columns:minmax(0,1fr)!important;row-gap:36px}.p5-d .k5 .g12>*{grid-column:auto!important}.p5-d .k5 .hd{font-size:52px!important}.p5-d .k5 .st{font-size:32px!important}}
@media (max-width:560px){.p5-d .k5 .pad{padding-left:20px!important;padding-right:20px!important}}

/* Team: centred heading; group photo and portraits sit in the gold hairline frame used above, on a navy studio backdrop; rows alternate text and portrait */
.p5-d .k5 .team-in{padding-top:112px;border-top:1px solid rgba(125,95,46,0.35)}
.p5-d .k5 .frame{padding:14px;border:1px solid rgba(125,95,46,0.6)}
.p5-d .k5 .frame img{display:block;width:100%;height:auto;background:radial-gradient(120% 85% at 50% 22%,#3A5274 0%,#1A2B44 55%,#0D1826 100%)}
.p5-d .k5 .team-frame{max-width:1040px;margin:72px auto 0}
.p5-d .k5 .team-frame img{aspect-ratio:2/1;padding-top:2%;object-fit:contain;object-position:50% 100%}
.p5-d .k5 .lawyer{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;align-items:center;margin-top:112px}
.p5-d .k5 .lawyer-txt{grid-column:1/span 6;grid-row:1}
.p5-d .k5 .lawyer-img{grid-column:8/span 4;grid-row:1}
.p5-d .k5 .lawyer--flip .lawyer-txt{grid-column:7/span 6}
.p5-d .k5 .lawyer--flip .lawyer-img{grid-column:2/span 4}
/* The text of a row hugs the middle column, as in the flipped rows, so its gap to the portrait does not grow on wide screens */
.p5-d .k5 .lawyer:not(.lawyer--flip) .lawyer-txt{justify-self:end}
.p5-d .k5 .lawyer-img img{padding-top:10%}
.p5-d .k5 .lawyer-name{margin:0;font-size:38px;font-weight:300;line-height:1.15}
.p5-d .k5 .lawyer-role{margin-top:10px;font-size:16px;line-height:1.5;color:#4A5566}
.p5-d .k5 .lawyer-bio{margin-top:24px;max-width:460px;font-size:18px;line-height:1.7}
@media (max-width:900px){.p5-d .k5 .lawyer{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;margin-top:72px}.p5-d .k5 .lawyer-txt,.p5-d .k5 .lawyer--flip .lawyer-img{grid-column:1}.p5-d .k5 .lawyer-img,.p5-d .k5 .lawyer--flip .lawyer-txt{grid-column:2}.p5-d .k5 .lawyer-name{font-size:30px}.p5-d .k5 .team-in{padding-top:72px}}

/* ── Phone (< breakpoint) ───────────────────────────────── */
.p5-m{margin:0;background:#0D1826;min-height:100vh}
.p5-m .k5{font-family:'Host Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#0D1826;background:#F2F0EB;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.p5-m .k5 *{box-sizing:border-box}
.p5-m .k5 h1,.p5-m .k5 h2,.p5-m .k5 p,.p5-m .k5 ul{margin:0}
.p5-m .k5 ul{padding:0;list-style:none}
.p5-m .k5 a{color:inherit}
.p5-m .k5 .disp{font-family:'Noto Serif Display',Didot,Georgia,serif}
.p5-m .k5 .nl{text-decoration:none;text-underline-offset:6px;text-decoration-thickness:1px}
.p5-m .k5 .btn-solid{display:flex;align-items:center;justify-content:center;background:#F2F0EB;color:#0D1826;text-decoration:none;font-weight:600}
.p5-m .k5 .wmbox{container-type:inline-size}
.p5-m .k5 .wm{font-size:77px;font-size:22cqw}
.p5-m .k5 .hero-sec :focus-visible{outline:2px solid #F2F0EB;outline-offset:4px}
.p5-m .k5 .about :focus-visible{outline:2px solid #0D1826;outline-offset:4px}
.p5-m .k5 .contact{color-scheme:dark}
.p5-m .k5 .contact :focus-visible{outline:2px solid #F2F0EB;outline-offset:4px}
.p5-m .k5 .ul{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.p5-m .k5 .tel{font-weight:600;white-space:nowrap;text-underline-offset:5px}
.p5-m .k5 fieldset{margin:0;padding:0;border:0;min-width:0}
.p5-m .k5 legend{padding:0}
.p5-m .k5 dl,.p5-m .k5 dd{margin:0}
.p5-m .k5 .f-legend{font-size:18px;font-weight:600;line-height:1.4}
.p5-m .k5 .f-label{display:block;font-size:16px;font-weight:600;line-height:1.4}
.p5-m .k5 .f-opt{font-weight:400;color:#AEB6C0}
.p5-m .k5 .f-help{margin-top:6px;font-size:15px;line-height:1.5;color:#AEB6C0}
.p5-m .k5 .f-input{display:block;width:100%;margin-top:8px;min-height:52px;padding:12px 14px;border:1px solid #7C889A;border-radius:0;background:#0D1826;color:#F2F0EB;font:inherit;font-size:17px;line-height:1.4}
.p5-m .k5 textarea.f-input{min-height:150px;resize:vertical}
.p5-m .k5 .f-select{appearance:none;-webkit-appearance:none;padding-right:44px}
.p5-m .k5 .f-tel{display:flex;margin-top:8px}
.p5-m .k5 .f-tel span{display:inline-flex;align-items:center;padding:0 14px;border:1px solid #7C889A;border-right:0;background:#18263D;font-size:17px}
.p5-m .k5 .f-tel .f-input{margin-top:0}
.p5-m .k5 .f-choice{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}
.p5-m .k5 .f-choice input{flex:none;width:20px;height:20px;margin:0;accent-color:#F2F0EB}
.p5-m .k5 .f-add{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.p5-m .k5 .f-urgent{padding:14px 16px;background:#1B2A44;font-size:16px;line-height:1.5}
.p5-m .k5 .f-warn{display:flex;gap:12px;margin-top:12px;padding:14px 16px;background:#2D323D;font-size:16px;line-height:1.5}
.p5-m .k5 .f-warn svg{flex:none;margin-top:2px;color:#D6BF94}
.p5-m .k5 .f-captcha{display:grid;place-items:center;width:300px;max-width:100%;height:65px;border:1px dashed #7C889A;font-size:14px;color:#AEB6C0}
.p5-m .k5 .f-dt{font-size:15px;color:#AEB6C0}
.p5-m .k5 .f-dd{margin-top:4px;font-size:17px;line-height:1.5}
/* Team: centred heading; group photo and portraits in the gold hairline frame on a navy studio backdrop; a section per lawyer: name across the top, below it text and portrait on alternating sides */
.p5-m .k5 .team-in{padding-top:56px;border-top:1px solid rgba(125,95,46,0.35)}
.p5-m .k5 .frame{padding:8px;border:1px solid rgba(125,95,46,0.6)}
.p5-m .k5 .frame img{display:block;width:100%;height:auto;background:radial-gradient(120% 85% at 50% 22%,#3A5274 0%,#1A2B44 55%,#0D1826 100%)}
.p5-m .k5 .team-frame{margin-top:32px}
.p5-m .k5 .team-frame img{padding-top:5%}
.p5-m .k5 .lawyer{margin-top:52px}
.p5-m .k5 .lawyer-name{margin:0;font-size:26px;font-weight:400;line-height:1.15}
.p5-m .k5 .lawyer-pic img{padding-top:10%}
.p5-m .k5 .lawyer-row{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:20px;align-items:center}
.p5-m .k5 .lawyer--flip .lawyer-pic{order:-1}
.p5-m .k5 .lawyer-role{font-size:14px;line-height:1.45;color:#4A5566}
.p5-m .k5 .lawyer-bio{margin-top:10px;font-size:15px;line-height:1.6}
/* Room below the form for the up button (components/nav/NavUp.vue) */
.p5-m .k5 #kontakt{padding-bottom:48px}
</style>
