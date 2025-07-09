// Alright, let's break down NgRx into its simplest terms with a relatable example: a shopping cart.

// What is NgRx?

// Imagine your application's data is like a messy room. NgRx is like a well-organized storage system. 
// It helps you keep your data consistent, predictable, and easy to manage, especially in complex applications.

// Key Concepts:

// Store:
// Think of the store as a central warehouse where all your application's data lives.
// In our shopping cart example, the store holds the list of items in the cart, the total price, etc.

// Actions:
// Actions are like instructions you give to the warehouse.
// Examples: "Add item to cart," "Remove item from cart," "Clear cart."


// Reducers:
// Reducers are like workers in the warehouse who follow the instructions (actions).
// They take the current state of the warehouse (the cart) and an action, and then return a new state based on the action.
// If the action is "Add item to cart," the reducer adds the item to the list in the warehouse.


// You're right, let's break down why each of those pieces is essential in NgRx, using our shopping cart analogy.

// 1. Reducers: The State Change Engine

// Why?

// Reducers are the only place where the application's state is allowed to change. 
// This enforces a single source of truth and predictable state updates.
// Imagine our shopping cart. If anyone could randomly add or remove items, 
// it would be chaotic. Reducers are the rule-followers. 
// They take an "action" (like "Add item") and the current state, and they produce a new state based on the action.   
// They keep the state immutable. Meaning, they don't change the original state, 
// they create a new copy. This makes it easier to track changes and debug.
// Simplified:

// Reducers are the "workers" who take orders (actions) and update the inventory (state) in a controlled way.   
// 2. Selectors: Efficient Data Retrieval

// Why?

// As your application grows, the store becomes complex. 
// Selectors allow you to efficiently extract specific pieces of data 
// from the store without having to navigate the entire store object.   
// In our shopping cart, calculating the totalPrice might involve iterating 
// through the cartItems array. A selector does this calculation once 
// and caches the result. This means that if the cartItems haven't changed,
//  the totalPrice doesn't need to be recalculated.
// Selectors also help to keep components decoupled 
// from the store's structure. If the store's structure changes, 
// only the selectors need to be updated, not the components.   
// Simplified:

// Selectors are the "inventory managers" who quickly and efficiently find the information you need in the warehouse.
// 3. Effects: Handling Side Effects

// Why?

// Reducers must be pure functions. This means they cannot have side effects (e.g., making API calls, interacting with local storage).
//  Effects are where you handle these side effects.   
// When you click "Place order," you need to send the order to a server. Effects listen for the "Place order" action and 
// then make the HTTP request. Once the request is complete, 
// they dispatch a new action (e.g., "Order placed successfully") to update the store.
// Effects keep side effects out of the components, and out of the reducers. This keeps components, and reducers pure, and testable.
// Simplified:

// Effects are the "communication and external tasks" department. 
// They handle all the interactions with the outside world, like talking to the server.   
// In essence:

// Reducers ensure that state changes are predictable and controlled.   
// Selectors ensure that data retrieval is efficient and decoupled.   
// Effects ensure that side effects are handled in a clean and organized way.
// By separating these concerns, NgRx helps you build applications that are more robust, maintainable, and testable.


// Sources and related content


import {createAction, props} from '@ngrx/store';
import { CartItem } from "./cart.interface";

// create action for add cart
export const addToCart = createAction(
    // specity the action type
    '[Cart] Add to Cart',
    // this function defines the payload associated with the action
    props<{ item: CartItem }>()
)
// removeItem: An action that removes an item from the cart. It expects a payload with an itemId property of type number
export const removeToCart = createAction(
    '[Cart] remove to Cart',
    props<{ itemId: number }> ()
);
// : An action that updates the total price of the cart. It expects a payload with a total property of type number.
export const updateCart = createAction(
    '[Cart] update Cart',
    props<{ total: number }> ()
)
// clearCart: An action that clears all items from the cart. This action doesn't require a payload.
export const clearCart = createAction(
    '[Cart] clear Cart'
)

export const placeOrder = createAction(
    '[Cart] place Order'
)

export const placeOrderSuccess = createAction(
    '[Cart] place Order Success'
)

export const placeOrderFailure = createAction(
    '[Cart] place Order Failure',
    props<{ error: string}> ()  
)