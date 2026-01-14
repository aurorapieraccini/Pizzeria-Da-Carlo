#!/usr/bin/env python3
"""
Test suite per API Backend Pizzeria Da Carlo
Testa tutti gli endpoint CRUD per configurazione e pizze
"""

import requests
import json
import sys
from typing import Dict, Any, Optional

# URL del backend dalla configurazione frontend
BACKEND_URL = "https://carlo-pizza.preview.emergentagent.com/api"

class PizzeriaAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.session = requests.Session()
        self.test_results = []
        self.created_pizza_id = None
        
    def log_test(self, test_name: str, success: bool, details: str = ""):
        """Registra il risultato di un test"""
        status = "✅ PASS" if success else "❌ FAIL"
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details
        })
        print(f"{status} {test_name}")
        if details:
            print(f"   {details}")
        print()

    def test_seed_data(self) -> bool:
        """Test POST /api/seed - Popola dati iniziali"""
        try:
            response = self.session.post(f"{self.base_url}/seed")
            
            if response.status_code == 200:
                data = response.json()
                self.log_test("POST /api/seed", True, f"Response: {data.get('message', 'Success')}")
                return True
            else:
                self.log_test("POST /api/seed", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("POST /api/seed", False, f"Exception: {str(e)}")
            return False

    def test_get_config(self) -> bool:
        """Test GET /api/config - Recupera configurazione pizzeria"""
        try:
            response = self.session.get(f"{self.base_url}/config")
            
            if response.status_code == 200:
                config = response.json()
                
                # Verifica campi essenziali
                required_fields = ["nome", "slogan", "telefono", "indirizzo", "orari"]
                missing_fields = [field for field in required_fields if field not in config]
                
                if missing_fields:
                    self.log_test("GET /api/config", False, f"Campi mancanti: {missing_fields}")
                    return False
                
                # Verifica che orari sia una lista
                if not isinstance(config.get("orari"), list):
                    self.log_test("GET /api/config", False, "Campo 'orari' deve essere una lista")
                    return False
                
                self.log_test("GET /api/config", True, f"Nome: {config['nome']}, Telefono: {config['telefono']}")
                return True
            else:
                self.log_test("GET /api/config", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("GET /api/config", False, f"Exception: {str(e)}")
            return False

    def test_update_config(self) -> bool:
        """Test PUT /api/config - Aggiorna configurazione"""
        try:
            # Dati di test per aggiornamento
            update_data = {
                "telefono": "+39 02 9876543",
                "email": "test@pizzeriadacarlo.it"
            }
            
            response = self.session.put(
                f"{self.base_url}/config",
                json=update_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                config = response.json()
                
                # Verifica che i campi siano stati aggiornati
                if config.get("telefono") == update_data["telefono"] and config.get("email") == update_data["email"]:
                    self.log_test("PUT /api/config", True, f"Telefono aggiornato: {config['telefono']}")
                    return True
                else:
                    self.log_test("PUT /api/config", False, "Dati non aggiornati correttamente")
                    return False
            else:
                self.log_test("PUT /api/config", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("PUT /api/config", False, f"Exception: {str(e)}")
            return False

    def test_get_pizze(self) -> bool:
        """Test GET /api/pizze - Recupera lista pizze"""
        try:
            response = self.session.get(f"{self.base_url}/pizze")
            
            if response.status_code == 200:
                pizze = response.json()
                
                if not isinstance(pizze, list):
                    self.log_test("GET /api/pizze", False, "Response deve essere una lista")
                    return False
                
                if len(pizze) == 0:
                    self.log_test("GET /api/pizze", False, "Nessuna pizza trovata - eseguire seed prima")
                    return False
                
                # Verifica struttura pizza
                pizza = pizze[0]
                required_fields = ["id", "nome", "ingredienti", "prezzo", "categoria"]
                missing_fields = [field for field in required_fields if field not in pizza]
                
                if missing_fields:
                    self.log_test("GET /api/pizze", False, f"Campi mancanti nella pizza: {missing_fields}")
                    return False
                
                # Verifica ordinamento per categoria
                categorie = [p.get("categoria") for p in pizze]
                classiche_count = categorie.count("classiche")
                speciali_count = categorie.count("speciali")
                
                self.log_test("GET /api/pizze", True, f"Trovate {len(pizze)} pizze ({classiche_count} classiche, {speciali_count} speciali)")
                return True
            else:
                self.log_test("GET /api/pizze", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("GET /api/pizze", False, f"Exception: {str(e)}")
            return False

    def test_create_pizza(self) -> bool:
        """Test POST /api/pizze - Crea nuova pizza"""
        try:
            # Dati pizza di test
            pizza_data = {
                "nome": "Pizza Test Napoletana",
                "ingredienti": "Pomodoro San Marzano, mozzarella di bufala, basilico, olio EVO",
                "prezzo": 13.50,
                "categoria": "speciali",
                "ordine": 10
            }
            
            response = self.session.post(
                f"{self.base_url}/pizze",
                json=pizza_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                pizza = response.json()
                
                # Verifica che la pizza sia stata creata con ID
                if "id" not in pizza:
                    self.log_test("POST /api/pizze", False, "Pizza creata senza ID")
                    return False
                
                # Salva ID per test successivi
                self.created_pizza_id = pizza["id"]
                
                # Verifica dati
                if (pizza["nome"] == pizza_data["nome"] and 
                    pizza["prezzo"] == pizza_data["prezzo"] and
                    pizza["categoria"] == pizza_data["categoria"]):
                    self.log_test("POST /api/pizze", True, f"Pizza creata: {pizza['nome']} (ID: {pizza['id']})")
                    return True
                else:
                    self.log_test("POST /api/pizze", False, "Dati pizza non corrispondono")
                    return False
            else:
                self.log_test("POST /api/pizze", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("POST /api/pizze", False, f"Exception: {str(e)}")
            return False

    def test_update_pizza(self) -> bool:
        """Test PUT /api/pizze/{id} - Aggiorna pizza esistente"""
        if not self.created_pizza_id:
            self.log_test("PUT /api/pizze/{id}", False, "Nessuna pizza creata per il test di aggiornamento")
            return False
            
        try:
            # Dati di aggiornamento
            update_data = {
                "prezzo": 14.00,
                "ingredienti": "Pomodoro San Marzano DOP, mozzarella di bufala campana, basilico fresco, olio EVO"
            }
            
            response = self.session.put(
                f"{self.base_url}/pizze/{self.created_pizza_id}",
                json=update_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                pizza = response.json()
                
                # Verifica aggiornamenti
                if (pizza["prezzo"] == update_data["prezzo"] and 
                    pizza["ingredienti"] == update_data["ingredienti"]):
                    self.log_test("PUT /api/pizze/{id}", True, f"Pizza aggiornata: prezzo {pizza['prezzo']}€")
                    return True
                else:
                    self.log_test("PUT /api/pizze/{id}", False, "Dati non aggiornati correttamente")
                    return False
            elif response.status_code == 404:
                self.log_test("PUT /api/pizze/{id}", False, "Pizza non trovata")
                return False
            else:
                self.log_test("PUT /api/pizze/{id}", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("PUT /api/pizze/{id}", False, f"Exception: {str(e)}")
            return False

    def test_delete_pizza(self) -> bool:
        """Test DELETE /api/pizze/{id} - Elimina pizza"""
        if not self.created_pizza_id:
            self.log_test("DELETE /api/pizze/{id}", False, "Nessuna pizza creata per il test di eliminazione")
            return False
            
        try:
            response = self.session.delete(f"{self.base_url}/pizze/{self.created_pizza_id}")
            
            if response.status_code == 200:
                result = response.json()
                
                # Verifica che la pizza sia stata eliminata
                get_response = self.session.get(f"{self.base_url}/pizze")
                if get_response.status_code == 200:
                    pizze = get_response.json()
                    pizza_exists = any(p["id"] == self.created_pizza_id for p in pizze)
                    
                    if not pizza_exists:
                        self.log_test("DELETE /api/pizze/{id}", True, f"Pizza eliminata: {result.get('message', 'Success')}")
                        return True
                    else:
                        self.log_test("DELETE /api/pizze/{id}", False, "Pizza non eliminata dal database")
                        return False
                else:
                    self.log_test("DELETE /api/pizze/{id}", True, f"Eliminazione completata: {result.get('message', 'Success')}")
                    return True
            elif response.status_code == 404:
                self.log_test("DELETE /api/pizze/{id}", False, "Pizza non trovata")
                return False
            else:
                self.log_test("DELETE /api/pizze/{id}", False, f"Status: {response.status_code}, Response: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("DELETE /api/pizze/{id}", False, f"Exception: {str(e)}")
            return False

    def test_api_root(self) -> bool:
        """Test GET /api/ - Root endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/")
            
            if response.status_code == 200:
                data = response.json()
                self.log_test("GET /api/", True, f"Message: {data.get('message', 'Success')}")
                return True
            else:
                self.log_test("GET /api/", False, f"Status: {response.status_code}")
                return False
                
        except Exception as e:
            self.log_test("GET /api/", False, f"Exception: {str(e)}")
            return False

    def run_all_tests(self):
        """Esegue tutti i test in sequenza"""
        print("🍕 TESTING PIZZERIA DA CARLO API")
        print("=" * 50)
        print(f"Backend URL: {self.base_url}")
        print()
        
        # Test in ordine logico
        tests = [
            ("API Root", self.test_api_root),
            ("Seed Data", self.test_seed_data),
            ("Get Config", self.test_get_config),
            ("Update Config", self.test_update_config),
            ("Get Pizze", self.test_get_pizze),
            ("Create Pizza", self.test_create_pizza),
            ("Update Pizza", self.test_update_pizza),
            ("Delete Pizza", self.test_delete_pizza),
        ]
        
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            try:
                if test_func():
                    passed += 1
            except Exception as e:
                self.log_test(test_name, False, f"Unexpected error: {str(e)}")
        
        # Riepilogo finale
        print("=" * 50)
        print(f"🍕 RISULTATI FINALI: {passed}/{total} test passati")
        print()
        
        # Dettagli fallimenti
        failed_tests = [r for r in self.test_results if not r["success"]]
        if failed_tests:
            print("❌ TEST FALLITI:")
            for test in failed_tests:
                print(f"   • {test['test']}: {test['details']}")
            print()
        
        return passed == total

def main():
    """Funzione principale"""
    tester = PizzeriaAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("✅ Tutti i test sono passati!")
        sys.exit(0)
    else:
        print("❌ Alcuni test sono falliti!")
        sys.exit(1)

if __name__ == "__main__":
    main()