# 🛒 Cement Store – Product Listing with Cart Limit

This project is a **React Native (Expo)** app that shows cement products in a grid and allows you to add them to your cart with a fun, interactive quantity selector — just like live shopping sites!

---

## 📌 What This App Does
- Shows a **list of cement products** with name, price, discount, and image.
- Lets you **add items to your cart** with a green "Add" button.
- Once you click "Add", it changes into quantity controls:
  ```
  [<<] [-] [Qty] [+] [>>]
  ```
  - `<<` decreases quantity by 5  
  - `-` decreases by 1  
  - `+` increases by 1  
  - `>>` increases by 5
- Keeps **track of total cart quantity** in real time in the header.
- **Cart limit is 20 items total**.  
  - If you reach the limit, it shows a **red error message**:  
    ```
    Maximum 20 allowed per order. Please place another order if required.
    ```
  - All **increment buttons are disabled** once the limit is reached.

---

## ⚙️ How It Works 

### **`App`**
This is where everything starts. It:
- Loads the list of dummy products.
- Keeps track of **how many of each product is in the cart**.
- Calculates the **total quantity** of all products combined.
- Passes this info down to the product cards and header.

---

### **`handleAdd(productId)`**
- Runs when you click **"Add"** for a product.
- Sets that product’s quantity to `1` in the cart.

---

### **`handleUpdateQuantity(productId, change)`**
- Runs when you press `+`, `-`, `>>`, or `<<`.
- Calculates the **new quantity**.
- Makes sure:
  - You can’t go **below 0**.
  - You can’t go **above 20 total items in the cart**.
- If the change would break the 20 limit, it **stops** and shows the error.

---

### **`calculateTotalQuantity()`**
- Adds up all product quantities to find the **total items in your cart**.

---

### **`isMaxLimitReached()`**
- Checks if the total cart quantity is **already 20**.
- If true, it disables all increment buttons.

---

### **`Header`**
- Shows the **cart icon** and total items count at the top of the screen.
- Looks nice with an orange background.

---

### **`ProductCard`**
- Shows product info (image, name, price, MRP, discount).
- Displays either:
  - The green **"Add"** button  
  - OR the **quantity selector** if already in cart.
- Displays the **red error message** if max cart limit is reached.

---

## 🎨 Colors Used
- Background: **Slate Gray** (soft and easy on eyes)
- Add Button: **Green** (`#328616`)
- Error Message: **Bright Red**

---

## 📱 Responsive Design
- Layout adjusts to fit small, medium, and large screens.
- Product grid changes columns automatically for different devices.

---

## 🚀 How to Run
```bash
# Install dependencies
npm install

# Start the Expo project
npx expo start
```
