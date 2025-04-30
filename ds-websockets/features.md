1. Bestellung aufgeben
Client -> Server: place_order mit customerId, items.
Server -> Client: order_confirmation.

2. Status-Updates
Nach der Bestell-Bestätigung schickt der Server (mit setTimeout) nacheinander order_status_update mit Status
accepted -> preparing -> out_for_delivery -> delivered.

3. Bestellung stornieren
Solange Status nicht auf "out_for_delivery" oder "delivered" ist, kann der Client Nestellungen stornieren.
Client -> Server: cancel_order mit orderId.
Server -> Client: cancel_confirmation und bricht weitere Status-Updates ab.

4. Alle offenen Bestellungen ausgeben
Client -> Server: get_restaurant_orders mit restaurantId.
Server -> Client: restaurant_orders Liste.



1) Client → Server: Bestellung aufgeben

Typ: place_order
Payload:

    - customerId (String) – eindeutige Kunden-ID
    - items (Array) – Liste von Bestellpositionen
        jedes Item:
            - orderItemId (String)
			- quantity (Number)
			
{
  "type": "place_order",
  "customerId": "c1",
  "items": [
    { "orderItemId": "i1", "quantity": 2 },
    { "orderItemId": "i2", "quantity": 1 }
  ]
}

2) Server → Client: Bestellbestätigung

Typ: order_confirmation
Payload:

    - orderId (Number) – neu vergebene Bestell-ID
    - orderDate (String) – Datum der Bestätigung

{
  "type": "order_confirmation",
  "orderId": 1,
  "orderDate": "30.04.2025"
}

3) Server → Client: Status-Updates

Typ: order_status_update
Payload:

    - orderId (Number)
    - status (String) – einer von
    accepted, preparing, out_for_delivery, delivered
	- orderDate (String)

{
  "type": "order_status_update",
  "orderId": 1,
  "status": "preparing",
  "orderDate": "30.04.2025"
}

4) Client → Server: Bestellung stornieren

Typ: cancel_order
Payload:

    orderId (Number)

{
  "type": "cancel_order",
  "orderId": 1
}

5) Server → Client: Stornierungs-Bestätigung

Typ: cancel_confirmation
Payload:

    - orderId (Number)
    - status (String) – "cancelled"
	- orderDate (String)

{
  "type": "cancel_confirmation",
  "orderId": 1,
  "status": "cancelled",
  "orderDate": "30.04.2025"
}

6) Client → Server: Alle offenen Bestellungen abrufen

Typ: get_restaurant_orders
Payload:

    - restaurantId (String)

{
  "type": "get_restaurant_orders",
  "restaurantId": "r1"
}

7)  Server → Client: Offene Bestellungen

Typ: restaurant_orders
Payload:

    - restaurantId (String)
    - orders (Array) – Liste offener Bestellungen
        jedes Order-Objekt enthält:

            - orderId (Number)
            - customerId (String)
            - items
			- status (String)
			- orderDate (String)

{
  "type": "restaurant_orders",
  "restaurantId": "rest-123",
  "orders": [
    {
      "orderId": 2,
      "customerId": "c2",
      "items": [
        { "orderItemId": "i1", "quantity": 1 }
      ],
      "status": "preparing",
      "orderDate": "30.04.2025"
    }
  ]
}