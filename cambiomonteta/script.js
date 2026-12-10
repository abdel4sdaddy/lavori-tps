
var cambi = new XMLHttpRequest();

var tassi = {};

var nomiValute = {
    USD: "Dollaro statunitense",
    JPY: "Yen giapponese",
    CZK: "Corona ceca",
    DKK: "Corona danese",
    GBP: "Sterlina britannica",
    HUF: "Fiorino ungherese",
    PLN: "Zloty polacco",
    RON: "Leu rumeno",
    SEK: "Corona svedese",
    CHF: "Franco svizzero",
    ISK: "Corona islandese",
    NOK: "Corona norvegese",
    TRY: "Lira turca",
    AUD: "Dollaro australiano",
    BRL: "Real brasiliano",
    CAD: "Dollaro canadese",
    CNY: "Yuan cinese",
    HKD: "Dollaro di Hong Kong",
    IDR: "Rupia indonesiana",
    ILS: "Shekel israeliano",
    INR: "Rupia indiana",
    KRW: "Won sudcoreano",
    MXN: "Peso messicano",
    MYR: "Ringgit malese",
    NZD: "Dollaro neozelandese",
    PHP: "Peso filippino",
    SGD: "Dollaro di Singapore",
    THB: "Baht thailandese",
    ZAR: "Rand sudafricano"
};

// Caricamento del file XML

cambi.open("GET", "eurofxref-daily.xml", true);

cambi.onreadystatechange = function() {

    if (cambi.readyState == 4) {

        if (cambi.status == 200) {

            var xml = cambi.responseXML;

            if (!xml) {
                mostraErrore("Impossibile leggere il file XML.");
                return;
            }

            var valute = xml.getElementsByTagNameNS("*", "Cube");

            var dataCambio = "";

            for (var i = 0; i < valute.length; i++) {

                var valuta = valute[i].getAttribute("currency");

                var cambio = valute[i].getAttribute("rate");

                var data = valute[i].getAttribute("time");

                if (valuta != null && cambio != null) {

                    tassi[valuta] = parseFloat(cambio);

                }

                if (data != null) {
                    dataCambio = data;
                }
            }

            // Popolamento automatico del menu

            var select = document.getElementById("valuta");

            select.innerHTML = "";

            for (var codice in tassi) {

                var opzione = document.createElement("option");

                opzione.value = codice;

                opzione.textContent =
                    codice + " - " +
                    (nomiValute[codice] || codice);

                select.appendChild(opzione);
            }

            select.disabled = false;

            if (tassi["USD"]) {
                select.value = "USD";
            }

            document.getElementById("stato").textContent =
                "✓ Tassi aggiornati - " + dataCambio;

        } else {

            mostraErrore("Errore nel caricamento del file XML.");

        }
    }
};

cambi.onerror = function() {
    mostraErrore("Impossibile collegarsi al file dei cambi.");
};

cambi.send();


// Funzione per convertire la valuta

function converti() {

    var valuta = document.getElementById("valuta").value;

    var quantitaTesto = document.getElementById("quantita").value;

    var quantita = parseFloat(
        quantitaTesto.trim().replace(",", ".")
    );

    var cambio = tassi[valuta];

    if (Object.keys(tassi).length === 0) {
        mostraErrore("Attendi il caricamento dei tassi.");
        return;
    }

    if (quantitaTesto.trim() === "" || !isFinite(quantita) || quantita <= 0) {
        mostraErrore("Inserisci un importo valido e maggiore di zero.");
        return;
    }

    if (!cambio || !isFinite(cambio)) {
        mostraErrore("Tasso di cambio non disponibile.");
        return;
    }

    // Calcolo della conversione

    var euro = quantita / cambio;

    var risultato = document.getElementById("risultato");

    var valoreEuro = document.getElementById("valoreEuro");

    var tasso = document.getElementById("tasso");

    // Visualizzazione del risultato

    valoreEuro.textContent = euro.toLocaleString("it-IT", {
        style: "currency",
        currency: "EUR"
    });

    tasso.textContent =
        "1 " + valuta + " = " +
        (1 / cambio).toFixed(4) + " EUR";

    risultato.style.display = "block";

    document.getElementById("stato").className = "status";

}


// Funzione per mostrare gli errori

function mostraErrore(messaggio) {

    document.getElementById("stato").textContent = messaggio;

    document.getElementById("stato").className = "status error";

    document.getElementById("risultato").style.display = "none";

}
