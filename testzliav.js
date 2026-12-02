javascript:(function() {

    let text = window.getSelection().toString();

    let ceny = [...text.matchAll(/(\d+(?:[ \u00a0\u202f]\d{3})*(?:[.,]\d+)?)\s*€/g)]
        .map(x => parseFloat(x[1].replace(/\s/g, "").replace(",", ".")));

    let zlava = text.match(/(\d+(?:[.,]\d+)?)\s*%/);

    if (ceny.length !== 2 || !zlava) {
        alert("Označ pôvodnú cenu, zľavnenú cenu a percento zľavy.");
        return;
    }

    let povodna = Math.max(...ceny);
    let nova = Math.min(...ceny);

    if (povodna <= 0) {
        alert("Neplatná pôvodná cena.");
        return;
    }

    let uvedena = parseFloat(zlava[1].replace(",", "."));
    let skutocna = (povodna - nova) / povodna * 100;
    let spravne = Math.abs(skutocna - uvedena) <= 0.5;

    alert(
        "Pôvodná cena: " + povodna.toFixed(2) + " €\n" +
        "Zľavnená cena: " + nova.toFixed(2) + " €\n" +
        "Uvedená zľava: " + uvedena + " %\n" +
        "Skutočná zľava: " + skutocna.toFixed(2) + " %\n\n" +
        (spravne ? "Zľava je správna!" : "Zľava nesedí!")
    );

})();
