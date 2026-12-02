# Testovanie-Zliav

## Popis projektu

Tento projekt slúži na overovanie správnosti zliav v internetových obchodoch pomocou JavaScriptu. Skript porovnáva uvedenú percentuálnu zľavu so skutočnou zľavou vypočítanou z pôvodnej a zľavnenej ceny.

## Funkcionalita

- Získanie cien a percentuálnej zľavy z označeného textu.
- Výpočet skutočnej percentuálnej zľavy.
- Porovnanie uvedenej a vypočítanej zľavy.
- Zobrazenie výsledku v oznamovacom okne.
- Podpora desatinnej čiarky aj bodky.

## Návod na použitie

1. Vytvorte novú záložku v prehliadači.
2. Do URL adresy záložky vložte JavaScript kód v jednom riadku.
3. Otvorte ľubovoľný e-shop.
4. Označte pôvodnú cenu, zľavnenú cenu a percento zľavy.
5. Kliknite na vytvorenú záložku.
6. Zobrazí sa okno s výsledkom kontroly.

## Vzorec na výpočet zľavy

Zľava (%) = (pôvodná cena − nová cena) / pôvodná cena × 100

## Príklad

- Pôvodná cena: 100 €
- Zľavnená cena: 75 €
- Uvedená zľava: 25 %
- Vypočítaná zľava: 25 %
- Výsledok: Zľava je správna!

## Obmedzenia

- Skript podporuje ceny so symbolom € za číslom.
- Označený text musí obsahovať presne dve ceny a percentuálnu zľavu.
- Povolená odchýlka je 0,5 percentuálneho bodu.
- Skript neoveruje históriu cien produktu.

## Použité technológie

- JavaScript
- Bookmarklet
- ChatGPT – pomoc pri generovaní skriptu

## Typ testovania

Black box, manuálne a automatické, funkčné a exploračné testovanie.
