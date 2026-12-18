# Node Hotel Application

A Node.js application built with **Express.js** and **MongoDB** to manage hotel staff and menu items. The API provides create, read, update, and delete (CRUD) operations for both resources.

## API Endpoints

### Persons

| Operation | Method | Endpoint | Description |
| --- | --- | --- | --- |
| Add a person | `POST` | `/person` | Create a staff member. |
| Get all persons | `GET` | `/person` | Retrieve all staff members. |
| Filter by work type | `GET` | `/person/:workType` | Retrieve staff by role, such as chef, waiter, or manager. |
| Update a person | `PUT` | `/person/:id` | Update a staff member by ID. |
| Delete a person | `DELETE` | `/person/:id` | Delete a staff member by ID. |

### Menu Items

| Operation | Method | Endpoint | Description |
| --- | --- | --- | --- |
| Add a menu item | `POST` | `/menu` | Create a menu item. |
| Get all menu items | `GET` | `/menu` | Retrieve all menu items. |
| Filter by taste | `GET` | `/menu/:taste` | Retrieve items by taste, such as sweet, spicy, or sour. |
| Update a menu item | `PUT` | `/menu/:id` | Update a menu item by ID. |
| Delete a menu item | `DELETE` | `/menu/:id` | Delete a menu item by ID. |

## Data Models

### Person

Represents a hotel staff member.

| Field | Type | Description |
| --- | --- | --- |
| `name` | String | Person's name. |
| `age` | Number | Person's age. |
| `work` | Enum | Hotel role, such as chef, waiter, or manager. |
| `mobile` | String | Mobile number. |
| `email` | String | Email address (unique). |
| `address` | String | Address. |
| `salary` | Number | Salary. |

Example:

```json
{
  "name": "John Doe",
  "age": 30,
  "work": "waiter",
  "mobile": "123-456-7890",
  "email": "john@example.com",
  "address": "123 Main Street",
  "salary": 30000
}
```

### Menu Item

Represents an item available on the hotel menu.

| Field | Type | Description |
| --- | --- | --- |
| `name` | String | Item's name. |
| `price` | Number | Item's price. |
| `taste` | Enum | Taste, such as sweet, spicy, or sour. |
| `is_drink` | Boolean | Whether the item is a drink; defaults to `false`. |
| `ingredients` | Array of Strings | Ingredients; defaults to an empty array. |
| `num_sales` | Number | Number of sales; defaults to `0`. |

Example:

```json
{
  "name": "Spicy Chicken Curry",
  "price": 12.99,
  "taste": "spicy",
  "is_drink": false,
  "ingredients": ["chicken", "spices", "vegetables"],
  "num_sales": 50
}
```

## Getting Started

Install the dependencies:

```bash
npm install
```
