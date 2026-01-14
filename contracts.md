# Contratti API - Pizzeria Da Carlo

## Dati Mock da sostituire
File: `/app/frontend/src/data/mock.js`
- `pizzeriaConfig` → GET /api/config
- `menuPizze` → GET /api/pizze

## API Endpoints

### Configurazione Pizzeria
| Method | Endpoint | Descrizione |
|--------|----------|-------------|
| GET | /api/config | Ottiene configurazione pizzeria |
| PUT | /api/config | Aggiorna configurazione |

### Menu Pizze
| Method | Endpoint | Descrizione |
|--------|----------|-------------|
| GET | /api/pizze | Lista tutte le pizze |
| POST | /api/pizze | Crea nuova pizza |
| PUT | /api/pizze/{id} | Aggiorna pizza |
| DELETE | /api/pizze/{id} | Elimina pizza |

## Modelli MongoDB

### PizzeriaConfig
```json
{
  "_id": "config",
  "nome": "string",
  "slogan": "string",
  "logo": "string (URL)",
  "telefono": "string",
  "whatsapp": "string",
  "email": "string",
  "indirizzo": "string",
  "citta": "string",
  "cap": "string",
  "googleMapsUrl": "string",
  "orari": [{"giorno": "string", "orario": "string"}],
  "linkPrivacy": "string",
  "linkCookie": "string"
}
```

### Pizza
```json
{
  "_id": "ObjectId",
  "nome": "string",
  "ingredienti": "string",
  "prezzo": "float",
  "categoria": "string (classiche|speciali)",
  "ordine": "int"
}
```

## Integrazione Frontend
- Sostituire import da mock.js con chiamate API
- Usare useEffect + useState per fetch dati
- Gestire loading state
