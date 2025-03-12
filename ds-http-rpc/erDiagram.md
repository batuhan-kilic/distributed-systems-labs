```mermaid
erDiagram
   
    CUSTOMER {
        string customerId
        string name
        string email
        string phoneNumber
        string address
    }
   
    CUSTOMER_ORDER {
        string orderId
        string userId
        string restaurantId
        string totalPrice
        string status
        string orderDate
    }
    
    FOODITEM {
        string foodItemId
        string name
        string itemPrice
        string restaurantId
        string category
    }

    RESTAURANT {
        string restaurantId
        string name
        string address
        string cuisineType
    }

    ORDERITEM {
        string orderItemId
        string orderId
        string foodItemId
        string quantity
    }

    DELIVERYPERSON {
        string deliveryPersonId
        string orderId
        string name
        string phoneNumber
    }
    
    CUSTOMER ||--o{ CUSTOMER_ORDER : places
    FOODITEM ||--|| RESTAURANT : belongs 
    ORDERITEM ||--o{ FOODITEM : contains
    RESTAURANT ||--o{ CUSTOMER_ORDER : receives
    CUSTOMER_ORDER ||--|{ ORDERITEM : contains
    DELIVERYPERSON ||--o{ CUSTOMER_ORDER : delivers
```

    // Access Patterns
	
	1. Als ein registrierter Benutzer möchte ich eine Liste aller verfügbaren Restaurants abrufen, gefiltert nach Standort und Küchentyp, damit ich schnell eine passende Auswahl treffen kann.

	2. Als Kunde möchte ich eine Bestellung aufgeben, nachdem ich meine Entscheidung getroffen habe.

	3. Als ein Restaurant-Admin möchte ich eine Liste aller offenen Bestellungen für mein Restaurant abrufen, damit ich weiß, welche Bestellungen ich als Nächstes zubereiten muss.

	4. Als Kunde möchte ich eine Bestellung stornieren können.