# Esercizi - Derived State

## Setup del progetto

### 1. Scarica il progetto

**Opzione A — Git:**

```bash
git clone <url-del-repo>
```

**Opzione B — ZIP:**
Scarica lo zip da GitHub e **estrailo** prima di procedere. Non aprire i file direttamente dallo zip.

---

### 2. Apri la cartella giusta nel terminale

> ⚠️ **Attenzione:** `npm install` va eseguito **dentro** la cartella del progetto, non sul Desktop o in un'altra cartella.

👀 Verifica di essere nella cartella giusta — il terminale deve mostrare il nome della cartella del progetto:

```
.../derived-state $
```

Se hai scaricato lo ZIP, la cartella estratta potrebbe chiamarsi `derived-state-main` — entra dentro di essa prima di andare avanti.

Per verificare, puoi usare il comando `dir` (Windows) per vedere i file presenti. Dovresti vedere un file `package.json` tra gli altri.

---

### 3. Installa le dipendenze e avvia

```bash
npm install
npm run dev
```

Apri il browser su `http://localhost:5173`

---

## Esercizi

### Es. 1 — Statistiche di voto

Dato uno stato con una lista di voti, derivare tutte le statistiche senza creare stati aggiuntivi.

- Hai uno stato di partenza `const [grades, setGrades]`
- Calcola esclusivamente come derived state: la media, il voto più alto e quello più basso, il numero di sufficienze e insufficienze
- Usa il componente `Input` per inserire un nuovo voto e `Button` con testo "Aggiungi" (li trovi in `components/`)
- Al click sul pulsante le statistiche si devono aggiornare automaticamente
- Se l'input è vuoto, il pulsante deve essere `disabled`

---

### Es. 2 — Filtro prodotti

Una lista di prodotti con filtri attivi. I prodotti filtrati e il conteggio devono essere derived state, non stati separati.

- Hai due stati di partenza: `const [category, setCategory]` e `const [priceMax, setPriceMax]`
- Calcola esclusivamente come derived state:
  - `filteredProducts` → prodotti filtrati per categoria e prezzo massimo
  - `resultsCount` → numero di prodotti trovati
  - `totalResultsPrice` → somma dei prezzi dei prodotti filtrati
