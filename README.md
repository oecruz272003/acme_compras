## Descripción
Este proyecto implementa dos microservicios RESTful en Node.js + Express:

- `MScheckInventory`: Consulta la disponibilidad de un producto en el inventario.
- `MScreateOrderPurshase`: Crea una orden de compra para un producto solicitado.

Cumple con los siguientes estándares:
- Arquitectura por capas (MVC)
- Validación de headers obligatorios
- Manejo centralizado de errores
- Documentación con Swagger (`/api-docs`)
- Estructura modularizada con mensajes centralizados (`.config/responseMessages.js`)
- Pruebas con `curl` listas para importar en Postman
- Flujo de trabajo Git Flow aplicado

---

## Requisitos
- Node.js >= 16.x
- npm >= 8.x

---

## Instalación
```bash
git clone <repo>
cd MS_Microservices
npm install
```

---

## Ejecución Local
```bash
npm start
```
Por defecto se ejecuta en `http://localhost:3000`

---

## Endpoints Disponibles

### Inventario
- **GET** `/MS/purshase/MScheckInventory/V1/chekProductInventory/:productId`
  - Headers: `transactionid`, `date`, `x-api-key`
  - Respuesta: Objeto `product` con ID y unidades

### Crear Orden
- **POST** `/MS/purshase/MScreateOrderPurshase/V1/createOrder`
  - Headers: `transactionid`, `date`, `x-api-key`
  - Body JSON con: `productId`, `units`, `price`, `clientID`, etc.
  - Respuesta: Objeto `order` con `orderID` y `orderstatus`

---

## Documentación Swagger
Accede a `http://localhost:3000/api-docs` para visualizar la documentación interactiva Swagger UI.

---

## Pruebas cURL
Ejecuta directamente los comandos del archivo:
```bash
tests/curl_requests.txt
```
O importa sus comandos en Postman para pruebas automatizadas.

---

## Estructura del Proyecto
```
acme_compras/
│
├── src/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── middlewares/
│   ├── models/
│   ├── docs/
│   └── .config/
├── tests/
├── README.md
├── package.json
└── ...
```

---

## Git Flow
Este repositorio utiliza el modelo de ramas Git Flow:
- `main`: contiene el código en producción. Pendiente
- `develop`: integración de nuevas funcionalidades. Ok
- `feature/<nombre>`: nuevas características o microservicios. Pendiente
- `release/<versión>`: versiones candidatas para producción. Pendiente
- `hotfix/<issue>`: correcciones críticas desde producción. Pendiente

Para comenzar:
```bash
git checkout -b develop origin/develop
git checkout -b feature/<nombre> develop
```

Se recomienda usar herramientas como [git-flow-avh](https://github.com/petervanderdoes/gitflow-avh) para automatizar comandos.

---

## Autor
Oscar Cruz P.
Acme Corporation.
2025

#include <stdio.h>
int main() {
    printf("Un buen desarrollador de software trabaja con disciplina, constancia y algo de café");
    return 0;
}